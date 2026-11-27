import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit';

export const dynamic = 'force-dynamic';

const createDeptSchema = z.object({
  code: z.string().trim().min(2).max(10).toUpperCase(),
  name: z.string().trim().min(3).max(100),
  description: z.string().trim().min(5).max(300),
  jurisdiction: z.string().trim().max(200).optional(),
});

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Admin access required' }, { status: 403 });
    }

    const departments = await prisma.department.findMany({
      include: {
        _count: {
          select: {
            officers: true,
            complaints: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ success: true, data: departments });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch departments' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Admin access required' }, { status: 403 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON request body' }, { status: 400 });
    }

    const result = createDeptSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error.errors[0].message }, { status: 400 });
    }

    const { code, name, description, jurisdiction } = result.data;

    let newDept;
    try {
      newDept = await prisma.department.create({
        data: { code, name, description, jurisdiction },
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
        return NextResponse.json({ success: false, error: 'Department code already exists' }, { status: 409 });
      }
      throw err;
    }

    await logAuditEvent({
      actorId: user.id,
      action: 'DEPARTMENT_CREATED',
      entityType: 'Department',
      entityId: newDept.id,
      metadata: { code, name },
      ipAddress: req.headers.get('x-forwarded-for') || req.ip,
    });

    return NextResponse.json({ success: true, data: newDept }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create department' }, { status: 500 });
  }
}
