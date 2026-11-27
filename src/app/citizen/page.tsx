import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { ComplaintStatus, Priority } from '@/types';
import { ArrowRight, FilePlus2, FileText, MapPin } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function CitizenDashboard() {
  const user = await getSessionUser();
  if (!user) return null;

  let totalCount = 0;
  let activeCount = 0;
  let resolvedCount = 0;
  let recentComplaints: any[] = [];

  try {
    const results = await Promise.all([
      prisma.complaint.count({ where: { citizenId: user.id } }),
      prisma.complaint.count({
        where: {
          citizenId: user.id,
          status: {
            in: [
              'SUBMITTED',
              'UNDER_REVIEW',
              'ASSIGNED',
              'IN_PROGRESS',
              'AWAITING_CITIZEN_RESPONSE',
              'REOPENED',
            ],
          },
        },
      }),
      prisma.complaint.count({
        where: { citizenId: user.id, status: 'RESOLVED' },
      }),
      prisma.complaint.findMany({
        where: { citizenId: user.id },
        include: {
          category: { select: { name: true } },
          department: { select: { name: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);
    totalCount = results[0];
    activeCount = results[1];
    resolvedCount = results[2];
    recentComplaints = results[3];
  } catch (err: unknown) {
    console.warn('Citizen dashboard DB query error:', err instanceof Error ? err.message : err);
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            Citizen overview
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            {user.name} · Track submitted grievances and department updates
          </p>
        </div>

        <Link href="/citizen/submit" className={buttonVariants({ variant: 'primary', size: 'md' })}>
          <FilePlus2 className="h-4 w-4" strokeWidth={1.5} />
          <span>File new grievance</span>
        </Link>
      </div>

      {/* Metrics Row — Compact Numbers Only */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-xs text-ink-muted">Total submitted</p>
          <p className="text-3xl font-medium tabular-nums text-ink mt-2 leading-none">
            {totalCount}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs text-ink-muted">Active and open</p>
          <p className="text-3xl font-medium tabular-nums text-amber-800 mt-2 leading-none">
            {activeCount}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs text-ink-muted">Resolved</p>
          <p className="text-3xl font-medium tabular-nums text-emerald-800 mt-2 leading-none">
            {resolvedCount}
          </p>
        </Card>
      </div>

      {/* Recent Grievances List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-medium text-ink">Recent grievances</h2>
          {totalCount > 5 && (
            <Link
              href="/citizen/complaints"
              className="text-xs font-medium text-gov-900 hover:underline inline-flex items-center gap-1"
            >
              <span>View all ({totalCount})</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          )}
        </div>

        {recentComplaints.length === 0 ? (
          <Card className="p-10 text-center space-y-3">
            <FileText className="mx-auto h-8 w-8 text-ink-muted" strokeWidth={1.5} />
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-ink">No grievances filed yet</h3>
              <p className="text-xs text-ink-secondary max-w-sm mx-auto">
                Report a damaged road, streetlight fault, or water leak with photo evidence and a map pin.
              </p>
            </div>
            <div className="pt-1">
              <Link href="/citizen/submit" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
                <FilePlus2 className="h-4 w-4" strokeWidth={1.5} />
                <span>File first grievance</span>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
            {recentComplaints.map((c) => (
              <div
                key={c.id}
                className="p-4 sm:p-5 hover:bg-neutral-50/80 transition-colors duration-150 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <DocketStamp referenceNumber={c.referenceNumber} status={c.status as ComplaintStatus} />
                    <StatusBadge status={c.status as ComplaintStatus} />
                    <PriorityBadge priority={c.priority as Priority} />
                    <span className="text-xs text-ink-muted font-mono tabular-nums">
                      {formatDate(c.createdAt)}
                    </span>
                  </div>

                  <h3 className="text-sm font-medium text-ink leading-snug">
                    {c.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1 min-w-0">
                      <MapPin className="h-3.5 w-3.5 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                      <span className="truncate max-w-[280px] sm:max-w-md">{c.address}</span>
                    </span>
                    {c.department && (
                      <span className="text-ink-muted">
                        {c.department.name}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex-shrink-0 w-full sm:w-auto flex justify-end">
                  <Link
                    href={`/citizen/complaints/${c.id}`}
                    className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full sm:w-auto' })}
                  >
                    <span>View docket</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
