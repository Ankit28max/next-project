import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { ComplaintStatus, Priority } from '@/types';
import { ArrowRight, Building2, Calendar, CheckCircle2, FileSearch, MapPin, Tag } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function PublicTrackPage({
  searchParams,
}: {
  searchParams: { ref?: string; search?: string };
}) {
  const rawQuery = (searchParams.ref || searchParams.search || '').trim();

  let complaint: {
    referenceNumber: string;
    title: string;
    status: ComplaintStatus;
    priority: Priority;
    address: string;
    resolutionSummary: string | null;
    resolvedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    category: { name: string } | null;
    department: { name: string; code: string } | null;
    statusHistory: Array<{
      id: string;
      newStatus: ComplaintStatus;
      remarks: string | null;
      createdAt: Date;
    }>;
  } | null = null;
  let queryError: string | null = null;

  if (rawQuery.length > 0 && rawQuery.length <= 64) {
    try {
      const found = await prisma.complaint.findFirst({
        where: {
          referenceNumber: { equals: rawQuery, mode: 'insensitive' },
        },
        select: {
          referenceNumber: true,
          title: true,
          status: true,
          priority: true,
          address: true,
          resolutionSummary: true,
          resolvedAt: true,
          createdAt: true,
          updatedAt: true,
          category: { select: { name: true } },
          department: { select: { name: true, code: true } },
          statusHistory: {
            where: { isInternal: false },
            select: {
              id: true,
              newStatus: true,
              remarks: true,
              createdAt: true,
            },
            orderBy: { createdAt: 'desc' },
          },
        },
      });
      if (found) {
        complaint = {
          ...found,
          status: found.status as ComplaintStatus,
          priority: found.priority as Priority,
          statusHistory: found.statusHistory.map((h) => ({
            ...h,
            newStatus: h.newStatus as ComplaintStatus,
          })),
        };
      }
    } catch (err) {
      console.warn('Public track query error:', err);
      queryError = 'Unable to reach the registry right now. Please try again shortly.';
    }
  }

  return (
    <div className="flex-1 bg-paper text-ink py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink">
            Track a civic docket
          </h1>
          <p className="text-sm text-ink-secondary">
            Enter a municipal reference number to view its public status and progress timeline. Personal details and internal staff notes are never shown here.
          </p>
        </div>

        {/* Search Form */}
        <form action="/track" method="GET" className="rounded-xl border border-black/[0.09] bg-paper-card p-4 shadow-xs">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <FileSearch
                className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
              <input
                type="text"
                name="ref"
                defaultValue={rawQuery}
                placeholder="GRV-2026-10045"
                aria-label="Case reference number"
                required
                className="h-10 w-full rounded-lg border border-black/15 bg-white pl-9 pr-3 text-sm font-mono text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-700/30 focus-visible:border-gov-700"
              />
            </div>
            <button type="submit" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Look up docket
            </button>
          </div>
        </form>

        {/* Results */}
        {queryError && (
          <div className="rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-900">
            {queryError}
          </div>
        )}

        {!queryError && rawQuery && !complaint && (
          <div className="rounded-xl border border-black/[0.08] bg-paper-card p-8 text-center space-y-3">
            <p className="text-sm font-medium text-ink">
              No docket matched <span className="font-mono">{rawQuery}</span>
            </p>
            <p className="text-xs text-ink-secondary max-w-md mx-auto">
              Check the exact reference code from your submission confirmation (for example <span className="font-mono">GRV-2026-10045</span>), or sign in to browse all your filings.
            </p>
            <div className="pt-2">
              <Link href="/login" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                Sign in to citizen portal
              </Link>
            </div>
          </div>
        )}

        {complaint && (
          <div className="rounded-2xl border border-black/[0.09] bg-paper-card shadow-xs overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-black/[0.07] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <DocketStamp referenceNumber={complaint.referenceNumber} status={complaint.status} />
                <div className="flex items-center gap-2">
                  <StatusBadge status={complaint.status} />
                  <PriorityBadge priority={complaint.priority} />
                </div>
              </div>
              <h2 className="text-xl font-medium text-ink leading-snug">{complaint.title}</h2>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-secondary pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  {complaint.address}
                </span>
                {complaint.category && (
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                    {complaint.category.name}
                  </span>
                )}
                {complaint.department && (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                    {complaint.department.name}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-ink-muted">
                  <Calendar className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  Filed {formatDate(complaint.createdAt)}
                </span>
              </div>
            </div>

            {/* Resolution Banner if resolved */}
            {complaint.resolutionSummary && (
              <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-200/70 flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-emerald-950">Resolution summary</p>
                  <p className="text-sm text-emerald-900 leading-relaxed">{complaint.resolutionSummary}</p>
                  {complaint.resolvedAt && (
                    <p className="font-mono text-xs text-emerald-800/80 tabular-nums">
                      Closed {formatDate(complaint.resolvedAt)}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Public Timeline */}
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-medium text-ink">Public progress log</h3>
              {complaint.statusHistory.length === 0 ? (
                <p className="text-xs text-ink-muted">No status updates recorded yet.</p>
              ) : (
                <ol className="space-y-4 border-l border-black/10 ml-2 pl-5">
                  {complaint.statusHistory.map((entry, idx) => (
                    <li key={entry.id} className="relative space-y-1">
                      <span
                        className={`absolute -left-[25px] top-1.5 h-2 w-2 rounded-full ${
                          idx === 0 ? 'bg-gov-900' : 'bg-neutral-300'
                        }`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-ink">
                          {entry.newStatus
                            .toLowerCase()
                            .replace(/_/g, ' ')
                            .replace(/^\w/, (c) => c.toUpperCase())}
                        </span>
                        <time className="font-mono text-xs text-ink-muted tabular-nums">
                          {formatDate(entry.createdAt)}
                        </time>
                      </div>
                      {entry.remarks && (
                        <p className="text-xs text-ink-secondary leading-relaxed">{entry.remarks}</p>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              <div className="pt-4 border-t border-black/[0.07] flex items-center justify-between text-xs">
                <span className="text-ink-muted">Are you the citizen who filed this report?</span>
                <Link
                  href="/login"
                  className="font-medium text-gov-900 hover:underline inline-flex items-center gap-1"
                >
                  <span>Sign in for full details</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
