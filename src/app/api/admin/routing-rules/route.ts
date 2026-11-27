import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { logAuditEvent } from '@/lib/audit';

export const dynamic = 'force-dynamic';

const createRuleSchema = z.object({
  keywords: z.string().trim().min(2, 'Keywords are required').max(300),
  departmentId: z.string().min(1, 'Department is required'),
  categoryId: z.string().optional().nullable(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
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

    const rules = await prisma.routingRule.findMany({
      include: {
        department: { select: { id: true, code: true, name: true } },
        category: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ success: true, data: rules });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch rules' }, { status: 500 });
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

    const result = createRuleSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error.errors[0].message }, { status: 400 });
    }

    const { keywords, departmentId, categoryId, priority } = result.data;

    let newRule;
    try {
      newRule = await prisma.routingRule.create({
        data: {
          keywords,
          departmentId,
          categoryId: categoryId || null,
          priority,
        },
        include: { department: true },
      });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2003') {
        return NextResponse.json(
          { success: false, error: 'Invalid departmentId or categoryId' },
          { status: 400 }
        );
      }
      throw err;
    }

    await logAuditEvent({
      actorId: user.id,
      action: 'ROUTING_RULE_CREATED',
      entityType: 'RoutingRule',
      entityId: newRule.id,
      metadata: { keywords, department: newRule.department.name },
      ipAddress: req.headers.get('x-forwarded-for') || req.ip,
    });

    return NextResponse.json({ success: true, data: newRule }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to create rule' }, { status: 500 });
  }
}
