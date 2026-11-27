import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;

    const complaint = await prisma.complaint.findUnique({
      where: { id },
      include: {
        citizen: { select: { id: true, name: true, email: true, phone: true } },
        category: true,
        department: true,
        assignedOfficer: {
          select: {
            id: true,
            employeeId: true,
            designation: true,
            user: { select: { name: true, email: true } },
            department: { select: { id: true, code: true, name: true } },
          },
        },
        images: true,
        statusHistory: {
          include: {
            actor: { select: { name: true, role: true } },
          },
          orderBy: { createdAt: 'asc' },
        },
        analyses: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        matchesAsSource: {
          include: {
            matchedComplaint: {
              select: {
                id: true,
                referenceNumber: true,
                title: true,
                status: true,
                createdAt: true,
              },
            },
          },
          orderBy: { combinedScore: 'desc' },
        },
        matchesAsTarget: {
          include: {
            complaint: {
              select: {
                id: true,
                referenceNumber: true,
                title: true,
                status: true,
                createdAt: true,
              },
            },
          },
          orderBy: { combinedScore: 'desc' },
        },
      },
    });

    if (!complaint) {
      return NextResponse.json({ success: false, error: 'Complaint not found' }, { status: 404 });
    }

    // Fail-closed role-based authorization check
    if (user.role === 'CITIZEN' && complaint.citizenId !== user.id) {
      return NextResponse.json({ success: false, error: 'Access denied' }, { status: 403 });
    }

    if (
      user.role === 'OFFICER' &&
      (!user.officerProfile?.departmentId ||
        complaint.departmentId !== user.officerProfile.departmentId)
    ) {
      return NextResponse.json(
        { success: false, error: 'Access restricted to officer assigned department' },
        { status: 403 }
      );
    }

    // Sanitize response for citizen view (no internal notes, fraud telemetry, or duplicate signals)
    if (user.role === 'CITIZEN') {
      const sanitized = {
        ...complaint,
        fraudRiskScore: undefined,
        fraudRiskLevel: undefined,
        duplicateScore: undefined,
        aiExplanation: undefined,
        statusHistory: complaint.statusHistory.filter((h) => !h.isInternal),
        matchesAsSource: [],
        matchesAsTarget: [],
        analyses: [],
      };
      return NextResponse.json({ success: true, data: sanitized });
    }

    return NextResponse.json({ success: true, data: complaint });
  } catch (error: unknown) {
    console.error('Fetch complaint details error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve complaint details' },
      { status: 500 }
    );
  }
}
