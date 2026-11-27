import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { MarkNotificationsReadButton } from '@/components/complaints/MarkNotificationsReadButton';
import { formatDate } from '@/lib/utils';
import { Clock, ExternalLink, Inbox } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function NotificationsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const notifications = await prisma.notification.findMany({
    where: { userId: user.id },
    include: {
      complaint: { select: { id: true, referenceNumber: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  const unreadCount = notifications.filter((n) => !n.readAt).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            Notifications
          </h1>
          <p className="text-xs text-ink-secondary mt-1">
            Status updates and department communications
          </p>
        </div>

        {unreadCount > 0 && <MarkNotificationsReadButton />}
      </div>

      {notifications.length === 0 ? (
        <Card className="p-10 text-center space-y-2">
          <Inbox className="mx-auto h-8 w-8 text-ink-muted" strokeWidth={1.5} />
          <h3 className="text-sm font-medium text-ink">No notifications yet</h3>
          <p className="text-xs text-ink-secondary">
            Updates appear here whenever an officer advances one of your grievances.
          </p>
        </Card>
      ) : (
        <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 sm:p-5 ${n.readAt ? 'bg-white' : 'bg-gov-50/40'}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!n.readAt && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gov-900 flex-shrink-0"
                        aria-label="Unread"
                      />
                    )}
                    <span className="font-medium text-sm text-ink">
                      {n.title}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">{n.message}</p>
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted font-mono tabular-nums pt-1">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{formatDate(n.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {!n.readAt && (
                    <MarkNotificationsReadButton notificationId={n.id} label="Mark read" />
                  )}
                  {n.complaint && (
                    <Link
                      href={`/citizen/complaints/${n.complaint.id}`}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      <span>View</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
