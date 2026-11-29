// Next.js Route Handler (PATCH /api/complaints/[id]/status): enforces RBAC status transitions and updates complaint + timeline inside a Prisma $transaction.
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { createNotification } from '@/lib/notifications';
import { logAuditEvent } from '@/lib/audit';
import { ComplaintStatus } from '@/types';

export const dynamic = 'force-dynamic';

const statusUpdateSchema = z.object({
  status: z.enum([
    'SUBMITTED',
    'UNDER_REVIEW',
    'ASSIGNED',
    'IN_PROGRESS',
    'AWAITING_CITIZEN_RESPONSE',
    'RESOLVED',
    'REJECTED',
    'REOPENED',
  ]),
  remarks: z.string().trim().max(2000).optional(),
  resolutionSummary: z.string().trim().max(2000).optional(),
  isInternal: z.boolean().optional(),
});

const ALLOWED_STAFF_TRANSITIONS: Record<ComplaintStatus, ComplaintStatus[]> = {
  SUBMITTED: ['UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_CITIZEN_RESPONSE', 'RESOLVED', 'REJECTED'],
  UNDER_REVIEW: ['UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_CITIZEN_RESPONSE', 'RESOLVED', 'REJECTED'],
  ASSIGNED: ['UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_CITIZEN_RESPONSE', 'RESOLVED', 'REJECTED'],
  IN_PROGRESS: ['UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_CITIZEN_RESPONSE', 'RESOLVED', 'REJECTED'],
  AWAITING_CITIZEN_RESPONSE: ['UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_CITIZEN_RESPONSE', 'RESOLVED', 'REJECTED'],
  REOPENED: ['UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_CITIZEN_RESPONSE', 'RESOLVED', 'REJECTED'],
  RESOLVED: ['REOPENED', 'RESOLVED'],
  REJECTED: ['REOPENED', 'UNDER_REVIEW', 'REJECTED'],
};

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON request body' }, { status: 400 });
    }

    const result = statusUpdateSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { status: newStatus, remarks, resolutionSummary, isInternal } = result.data;

    const complaint = await prisma.complaint.findUnique({
      where: { id },
      include: {
        citizen: { select: { id: true, name: true } },
        assignedOfficer: { select: { userId: true } },
      },
    });

    if (!complaint) {
      return NextResponse.json({ success: false, error: 'Complaint not found' }, { status: 404 });
    }

    const previousStatus = complaint.status as ComplaintStatus;

    // Role-based permission logic (fail closed)
    if (user.role === 'CITIZEN') {
      if (complaint.citizenId !== user.id) {
        return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
      }
      if (newStatus !== 'REOPENED' || previousStatus !== 'RESOLVED') {
        return NextResponse.json(
          { success: false, error: 'Citizens can only reopen grievances that have been marked resolved' },
          { status: 400 }
        );
      }
    } else if (user.role === 'OFFICER') {
      if (
        !user.officerProfile?.departmentId ||
        complaint.departmentId !== user.officerProfile.departmentId
      ) {
        return NextResponse.json(
          { success: false, error: 'Officers can only update complaints assigned to their department' },
          { status: 403 }
        );
      }
      if (!ALLOWED_STAFF_TRANSITIONS[previousStatus]?.includes(newStatus)) {
        return NextResponse.json(
          { success: false, error: `Invalid status transition from ${previousStatus} to ${newStatus}` },
          { status: 400 }
        );
      }
    } else if (user.role === 'ADMIN') {
      if (!ALLOWED_STAFF_TRANSITIONS[previousStatus]?.includes(newStatus)) {
        return NextResponse.json(
          { success: false, error: `Invalid status transition from ${previousStatus} to ${newStatus}` },
          { status: 400 }
        );
      }
    }

    if (newStatus === 'RESOLVED' && !resolutionSummary && !remarks) {
      return NextResponse.json(
        { success: false, error: 'A resolution summary is required to mark a grievance resolved' },
        { status: 400 }
      );
    }

    // Citizens and terminal public outcomes can never be marked internal
    const effectiveIsInternal =
      user.role === 'CITIZEN' ||
      newStatus === 'RESOLVED' ||
      newStatus === 'REJECTED' ||
      newStatus === 'REOPENED'
        ? false
        : Boolean(isInternal);

    const updated = await prisma.$transaction(async (tx) => {
      const comp = await tx.complaint.update({
        where: { id },
        data: {
          status: newStatus,
          resolutionSummary:
            newStatus === 'RESOLVED' ? resolutionSummary || remarks : complaint.resolutionSummary,
          resolvedAt: newStatus === 'RESOLVED' ? new Date() : complaint.resolvedAt,
          reopenedAt: newStatus === 'REOPENED' ? new Date() : complaint.reopenedAt,
        },
      });

      await tx.complaintStatusHistory.create({
        data: {
          complaintId: id,
          actorId: user.id,
          previousStatus,
          newStatus,
          remarks:
            remarks ||
            (newStatus === 'RESOLVED' ? resolutionSummary : `Status updated to ${newStatus}`),
          isInternal: effectiveIsInternal,
        },
      });

      return comp;
    });

    // Notify citizen if updated publicly by staff
    if (!effectiveIsInternal && complaint.citizenId !== user.id) {
      await createNotification({
        userId: complaint.citizenId,
        complaintId: complaint.id,
        title: `Grievance status updated: ${newStatus}`,
        message: `Your grievance ${complaint.referenceNumber} moved from ${previousStatus} to ${newStatus}.${
          remarks ? ` Officer remark: "${remarks}"` : ''
        }`,
        type: newStatus === 'RESOLVED' ? 'RESOLUTION' : 'STATUS_CHANGE',
      });
    }

    // Notify assigned officer when citizen reopens a resolved grievance
    if (newStatus === 'REOPENED' && complaint.assignedOfficer?.userId && complaint.assignedOfficer.userId !== user.id) {
      await createNotification({
        userId: complaint.assignedOfficer.userId,
        complaintId: complaint.id,
        title: `Docket reopened: ${complaint.referenceNumber}`,
        message: `${user.name} reopened resolved grievance ${complaint.referenceNumber} for re-inspection.`,
        type: 'STATUS_CHANGE',
      });
    }

    const ip = req.headers.get('x-forwarded-for') || req.ip;
    await logAuditEvent({
      actorId: user.id,
      action: 'STATUS_UPDATED',
      entityType: 'Complaint',
      entityId: complaint.id,
      metadata: {
        referenceNumber: complaint.referenceNumber,
        previousStatus,
        newStatus,
        isInternal: effectiveIsInternal,
        remarks,
      },
      ipAddress: ip,
    });

    // Mask internal telemetry when returning to citizen
    const responseData =
      user.role === 'CITIZEN'
        ? {
            ...updated,
            fraudRiskScore: undefined,
            fraudRiskLevel: undefined,
            duplicateScore: undefined,
            aiExplanation: undefined,
          }
        : updated;

    return NextResponse.json({
      success: true,
      message: `Status updated to ${newStatus}`,
      data: responseData,
    });
  } catch (error: unknown) {
    console.error('Update status error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update grievance status' },
      { status: 500 }
    );
  }
}
