import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { generateReferenceNumber } from '@/lib/utils';
import { runFullAIProcessingPipeline } from '@/lib/ai/pipeline';
import { createNotification } from '@/lib/notifications';
import { logAuditEvent } from '@/lib/audit';

export const dynamic = 'force-dynamic';

const VALID_STATUSES = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'ASSIGNED',
  'IN_PROGRESS',
  'AWAITING_CITIZEN_RESPONSE',
  'RESOLVED',
  'REJECTED',
  'REOPENED',
] as const;

const VALID_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] as const;
const VALID_RISKS = ['LOW', 'MEDIUM', 'HIGH'] as const;

const SAFE_UPLOAD_URL_REGEX = /^\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;

const createComplaintSchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters').max(150),
  description: z.string().trim().min(15, 'Description must be at least 15 characters').max(3000),
  categoryId: z.string().min(1).optional(),
  preferredDepartmentId: z.string().min(1).optional(),
  address: z.string().trim().min(5, 'Address must be at least 5 characters').max(500),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  urgencyDeclared: z.boolean().optional(),
  consentGiven: z.boolean().refine((val) => val === true, 'Consent is required'),
  images: z
    .array(
      z.object({
        storageUrl: z
          .string()
          .refine((url) => SAFE_UPLOAD_URL_REGEX.test(url) && !url.includes('..'), {
            message: 'Invalid image storage URL',
          }),
        fileName: z.string().min(1).max(255),
        mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
        fileSize: z.number().int().positive().max(10 * 1024 * 1024),
        imageHash: z.string().optional(),
      })
    )
    .max(5)
    .optional(),
});

async function computeServerImageHash(storageUrl: string): Promise<string | null> {
  try {
    const fileName = path.basename(storageUrl);
    const uploadsRoot = path.resolve(process.cwd(), 'public', 'uploads');
    const resolvedPath = path.resolve(uploadsRoot, fileName);
    if (!resolvedPath.startsWith(uploadsRoot + path.sep)) {
      return null;
    }
    const buffer = await fs.readFile(resolvedPath);
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    return `sha256-${sha256.slice(0, 32)}`;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const rawStatus = searchParams.get('status');
    const rawPriority = searchParams.get('priority');
    const departmentId = searchParams.get('departmentId');
    const categoryId = searchParams.get('categoryId');
    const rawRiskLevel = searchParams.get('riskLevel');
    const search = searchParams.get('search')?.trim();

    const parsedPage = parseInt(searchParams.get('page') || '1', 10);
    const parsedLimit = parseInt(searchParams.get('limit') || '20', 10);
    const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
    const limit = Math.min(100, Math.max(1, Number.isNaN(parsedLimit) ? 20 : parsedLimit));
    const skip = (page - 1) * limit;

    if (rawStatus && !VALID_STATUSES.includes(rawStatus as (typeof VALID_STATUSES)[number])) {
      return NextResponse.json({ success: false, error: 'Invalid status filter' }, { status: 400 });
    }
    if (rawPriority && !VALID_PRIORITIES.includes(rawPriority as (typeof VALID_PRIORITIES)[number])) {
      return NextResponse.json({ success: false, error: 'Invalid priority filter' }, { status: 400 });
    }
    if (rawRiskLevel && !VALID_RISKS.includes(rawRiskLevel as (typeof VALID_RISKS)[number])) {
      return NextResponse.json({ success: false, error: 'Invalid riskLevel filter' }, { status: 400 });
    }

    // Fail-closed role-based visibility scoping
    const where: any = {};

    if (user.role === 'CITIZEN') {
      where.citizenId = user.id;
    } else if (user.role === 'OFFICER') {
      if (!user.officerProfile?.departmentId) {
        return NextResponse.json(
          { success: false, error: 'Officer profile is missing a department assignment' },
          { status: 403 }
        );
      }
      where.departmentId = user.officerProfile.departmentId;
    }

    if (rawStatus) where.status = rawStatus;
    if (rawPriority) where.priority = rawPriority;
    if (departmentId && user.role === 'ADMIN') where.departmentId = departmentId;
    if (categoryId) where.categoryId = categoryId;
    // Never allow citizens to filter by masked fraudRiskLevel (prevents oracle leak)
    if (rawRiskLevel && user.role !== 'CITIZEN') where.fraudRiskLevel = rawRiskLevel;

    if (search) {
      where.OR = [
        { referenceNumber: { contains: search, mode: 'insensitive' } },
        { title: { contains: search, mode: 'insensitive' } },
        { address: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [total, complaints] = await Promise.all([
      prisma.complaint.count({ where }),
      prisma.complaint.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, code: true } },
          department: { select: { id: true, name: true, code: true } },
          assignedOfficer: {
            select: {
              id: true,
              employeeId: true,
              user: { select: { name: true } },
            },
          },
          images: { select: { id: true, storageUrl: true, fileName: true } },
          citizen: { select: { id: true, name: true, email: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    // Mask internal fraud/duplicate telemetry for citizens
    const sanitized = complaints.map((c) => {
      if (user.role === 'CITIZEN') {
        return {
          ...c,
          fraudRiskScore: undefined,
          fraudRiskLevel: undefined,
          duplicateScore: undefined,
          aiExplanation: undefined,
        };
      }
      return c;
    });

    return NextResponse.json({
      success: true,
      data: sanitized,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: unknown) {
    console.error('Fetch complaints error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve complaints' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
    }

    if (user.role !== 'CITIZEN') {
      return NextResponse.json(
        { success: false, error: 'Only citizen accounts may submit new grievances' },
        { status: 403 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON request body' }, { status: 400 });
    }

    const result = createComplaintSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const data = result.data;

    // Derive verified SHA-256 image hashes server-side from uploaded files (never trust client-supplied hash)
    const verifiedImages = data.images
      ? await Promise.all(
          data.images.map(async (img) => {
            const serverHash = await computeServerImageHash(img.storageUrl);
            return {
              storageUrl: img.storageUrl,
              fileName: img.fileName,
              mimeType: img.mimeType,
              fileSize: img.fileSize,
              imageHash: serverHash,
            };
          })
        )
      : [];

    // Create complaint with retry on rare referenceNumber unique collision (P2002)
    let newComplaint: any = null;
    let referenceNumber = '';

    for (let attempt = 0; attempt < 3; attempt++) {
      referenceNumber = generateReferenceNumber();
      try {
        newComplaint = await prisma.complaint.create({
          data: {
            referenceNumber,
            citizenId: user.id,
            title: data.title,
            description: data.description,
            categoryId: data.categoryId || null,
            departmentId: data.preferredDepartmentId || null,
            address: data.address,
            latitude: data.latitude ?? null,
            longitude: data.longitude ?? null,
            urgencyDeclared: data.urgencyDeclared ?? false,
            consentGiven: data.consentGiven,
            status: 'SUBMITTED',
            images:
              verifiedImages.length > 0
                ? { create: verifiedImages }
                : undefined,
            statusHistory: {
              create: {
                actorId: user.id,
                previousStatus: 'SUBMITTED',
                newStatus: 'SUBMITTED',
                remarks: 'Grievance registered by citizen. Awaiting automated classification.',
              },
            },
          },
          include: {
            images: true,
          },
        });
        break;
      } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002' && attempt < 2) {
          continue;
        }
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2003') {
          return NextResponse.json(
            { success: false, error: 'Invalid category or department reference' },
            { status: 400 }
          );
        }
        throw err;
      }
    }

    // Trigger AI Processing Pipeline with ALL uploaded image hashes & urgency flag
    const imageHashes = (newComplaint.images || [])
      .map((i: { imageHash: string | null }) => i.imageHash)
      .filter(Boolean) as string[];
    const imageUrls = (newComplaint.images || []).map((i: { storageUrl: string }) => i.storageUrl);

    const aiReport = await runFullAIProcessingPipeline({
      complaintId: newComplaint.id,
      referenceNumber,
      citizenId: user.id,
      title: newComplaint.title,
      description: newComplaint.description,
      categoryId: newComplaint.categoryId,
      preferredDepartmentId: data.preferredDepartmentId || null,
      urgencyDeclared: newComplaint.urgencyDeclared,
      latitude: newComplaint.latitude,
      longitude: newComplaint.longitude,
      imageHashes,
      imageUrls,
    });

    await createNotification({
      userId: user.id,
      complaintId: newComplaint.id,
      title: `Grievance registered: ${referenceNumber}`,
      message: `Your grievance has been submitted and routed to ${
        aiReport.resolvedDepartmentName || aiReport.classification.recommendedDepartmentCode || 'municipal triage'
      }.`,
      type: 'STATUS_CHANGE',
    });

    const ip = req.headers.get('x-forwarded-for') || req.ip;
    await logAuditEvent({
      actorId: user.id,
      action: 'COMPLAINT_SUBMITTED',
      entityType: 'Complaint',
      entityId: newComplaint.id,
      metadata: {
        referenceNumber,
        category: aiReport.classification.predictedCategory,
        duplicateScore: aiReport.duplicateScore,
        fraudScore: aiReport.fraudAssessment.riskScore,
      },
      ipAddress: ip,
    });

    // Return post-pipeline status while masking fraud & duplicate telemetry from citizens
    return NextResponse.json(
      {
        success: true,
        message: 'Grievance submitted successfully',
        data: {
          id: newComplaint.id,
          referenceNumber,
          status: aiReport.resolvedStatus,
          aiSummary: {
            category: aiReport.classification.predictedCategory,
            department:
              aiReport.resolvedDepartmentName || aiReport.classification.recommendedDepartmentCode,
            priority: aiReport.resolvedPriority,
            confidence: aiReport.classification.confidence,
          },
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Create complaint error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit grievance. Please try again.' },
      { status: 500 }
    );
  }
}
