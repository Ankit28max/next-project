import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit';
import { createNotification } from '@/lib/notifications';

export const dynamic = 'force-dynamic';

const assignSchema = z.object({
  departmentId: z.string().min(1).optional(),
  assignedOfficerId: z.string().min(1).optional().nullable(),
  reason: z.string().trim().max(1000).optional(),
});

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Only administrators may reassign departments or officers' },
        { status: 403 }
      );
    }

    const { id } = params;
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON request body' }, { status: 400 });
    }

    const result = assignSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { departmentId, assignedOfficerId, reason } = result.data;

    const complaint = await prisma.complaint.findUnique({ where: { id } });
    if (!complaint) {
      return NextResponse.json({ success: false, error: 'Complaint not found' }, { status: 404 });
    }

    const targetDepartmentId = departmentId || complaint.departmentId;

    if (departmentId) {
      const deptExists = await prisma.department.findUnique({
        where: { id: departmentId },
        select: { id: true },
      });
      if (!deptExists) {
        return NextResponse.json({ success: false, error: 'Target department not found' }, { status: 400 });
      }
    }

    let nextOfficerId: string | null =
      assignedOfficerId !== undefined
        ? assignedOfficerId
        : departmentId && departmentId !== complaint.departmentId
        ? null // Clear stale officer from previous department
        : complaint.assignedOfficerId;

    let targetOfficer: { id: string; userId: string; departmentId: string; active: boolean } | null = null;
    if (nextOfficerId) {
      targetOfficer = await prisma.officerProfile.findUnique({
        where: { id: nextOfficerId },
        select: { id: true, userId: true, departmentId: true, active: true },
      });
      if (!targetOfficer || !targetOfficer.active) {
        return NextResponse.json(
          { success: false, error: 'Assigned officer not found or inactive' },
          { status: 400 }
        );
      }
      if (targetDepartmentId && targetOfficer.departmentId !== targetDepartmentId) {
        return NextResponse.json(
          { success: false, error: 'Assigned officer does not belong to the target department' },
          { status: 400 }
        );
      }
    }

    const nextStatus = nextOfficerId ? 'ASSIGNED' : complaint.status;

    const updated = await prisma.$transaction(async (tx) => {
      const comp = await tx.complaint.update({
        where: { id },
        data: {
          departmentId: targetDepartmentId,
          assignedOfficerId: nextOfficerId,
          status: nextStatus,
        },
      });

      await tx.complaintStatusHistory.create({
        data: {
          complaintId: id,
          actorId: user.id,
          previousStatus: complaint.status,
          newStatus: nextStatus,
          remarks: `Reassigned by ${user.name}.${reason ? ` Reason: ${reason}` : ''}`,
          isInternal: true,
        },
      });

      return comp;
    });

    if (targetOfficer) {
      await createNotification({
        userId: targetOfficer.userId,
        complaintId: id,
        title: `Grievance assigned: ${complaint.referenceNumber}`,
        message: `Grievance ${complaint.referenceNumber} was assigned to your queue by ${user.name}.`,
        type: 'ASSIGNMENT',
      });
    }

    await logAuditEvent({
      actorId: user.id,
      action: 'COMPLAINT_REASSIGNED',
      entityType: 'Complaint',
      entityId: id,
      metadata: {
        departmentId: targetDepartmentId,
        assignedOfficerId: nextOfficerId,
        reason,
      },
      ipAddress: req.headers.get('x-forwarded-for') || req.ip,
    });

    return NextResponse.json({
      success: true,
      message: 'Grievance reassigned successfully',
      data: updated,
    });
  } catch (error: unknown) {
    console.error('Reassignment error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to reassign complaint' },
      { status: 500 }
    );
  }
}
