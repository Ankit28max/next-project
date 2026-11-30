// Next.js Route Handler (POST /api/complaints): validates citizen submission, computes server-side image hashes, stores complaint, and runs the AI pipeline.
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
export const maxDuration = 30;

const SAFE_UPLOAD_URL_REGEX = /^\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;
// Images stored in Vercel Blob (production) — only Vercel's public blob host is trusted.
const SAFE_BLOB_URL_REGEX =
  /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/uploads\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i;

function isSafeStorageUrl(url: string): boolean {
  if (url.includes('..')) return false;
  return SAFE_UPLOAD_URL_REGEX.test(url) || SAFE_BLOB_URL_REGEX.test(url);
}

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
          .refine(isSafeStorageUrl, {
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
    let buffer: Buffer;
    if (SAFE_BLOB_URL_REGEX.test(storageUrl)) {
      const res = await fetch(storageUrl, { cache: 'no-store' });
      if (!res.ok) return null;
      buffer = Buffer.from(await res.arrayBuffer());
    } else {
      const fileName = path.basename(storageUrl);
      const uploadsRoot = path.resolve(process.cwd(), 'public', 'uploads');
      const resolvedPath = path.resolve(uploadsRoot, fileName);
      if (!resolvedPath.startsWith(uploadsRoot + path.sep)) return null;
      buffer = await fs.readFile(resolvedPath);
    }
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    return `sha256-${sha256.slice(0, 32)}`;
  } catch {
    return null;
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

    const body = await req.json().catch(() => null);
    if (!body) {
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
    const verifiedImages = data.images
      ? await Promise.all(
          data.images.map(async (img) => ({
            storageUrl: img.storageUrl,
            fileName: img.fileName,
            mimeType: img.mimeType,
            fileSize: img.fileSize,
            imageHash: await computeServerImageHash(img.storageUrl),
          }))
        )
      : [];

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
            images: verifiedImages.length > 0 ? { create: verifiedImages } : undefined,
            statusHistory: {
              create: {
                actorId: user.id,
                previousStatus: 'SUBMITTED',
                newStatus: 'SUBMITTED',
                remarks: 'Grievance registered by citizen. Awaiting automated classification.',
              },
            },
          },
          include: { images: true },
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
      ipAddress: req.headers.get('x-forwarded-for') || req.ip,
    });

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
