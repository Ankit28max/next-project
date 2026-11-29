// Next.js Route Handler (PATCH /api/notifications): marks one or all user notifications as read.
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

const markReadSchema = z.object({
  notificationId: z.string().min(1).max(64).optional(),
});

export async function PATCH(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const rawBody = await req.json().catch(() => ({}));
    const parsed = markReadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid notificationId parameter' },
        { status: 400 }
      );
    }

    const { notificationId } = parsed.data;
    await prisma.notification.updateMany({
      where: notificationId ? { id: notificationId, userId: user.id } : { userId: user.id, readAt: null },
      data: { readAt: new Date() },
    });

    return NextResponse.json({ success: true, message: 'Notifications marked as read' });
  } catch (error: unknown) {
    console.error('Mark read notifications error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update notification state' },
      { status: 500 }
    );
  }
}
