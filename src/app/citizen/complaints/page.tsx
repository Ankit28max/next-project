import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { DocketStamp, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { ComplaintStatus, Priority } from '@/types';
import {
  ArrowRight,
  FilePlus2,
  FileText,
  Filter,
  MapPin,
  Search,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const VALID_STATUSES: ComplaintStatus[] = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'ASSIGNED',
  'IN_PROGRESS',
  'AWAITING_CITIZEN_RESPONSE',
  'RESOLVED',
  'REJECTED',
  'REOPENED',
];

interface Props {
  searchParams: {
    status?: string;
    search?: string;
    page?: string;
  };
}

export default async function CitizenComplaintsPage({ searchParams }: Props) {
  const user = await getSessionUser();
  if (!user) return null;

  const rawStatus = searchParams.status;
  const status = rawStatus && VALID_STATUSES.includes(rawStatus as ComplaintStatus)
    ? (rawStatus as ComplaintStatus)
    : undefined;
  const search = searchParams.search?.trim() || undefined;
  const parsedPage = parseInt(searchParams.page || '1', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 10;
  const skip = (page - 1) * limit;

  const where: any = { citizenId: user.id };

  if (status) {
    where.status = status;
  }

  if (search) {
    where.OR = [
      { referenceNumber: { contains: search, mode: 'insensitive' } },
      { title: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [total, complaints] = await Promise.all([
    prisma.complaint.count({ where }),
    prisma.complaint.findMany({
      where,
      include: {
        category: { select: { name: true } },
        department: { select: { name: true } },
        images: { take: 1, select: { storageUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
  ]);

  const totalPages = Math.ceil(total / limit);

  const buildPageHref = (nextPage: number) => {
    const params = new URLSearchParams();
    params.set('page', String(nextPage));
    if (status) params.set('status', status);
    if (search) params.set('search', search);
    return `/citizen/complaints?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            My grievances <span className="font-mono text-base text-ink-muted tabular-nums">({total})</span>
          </h1>
          <p className="text-xs text-ink-secondary mt-1">
            All civic issues filed under your account
          </p>
        </div>

        <Link href="/citizen/submit" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
          <FilePlus2 className="h-4 w-4" strokeWidth={1.5} />
          <span>File new grievance</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <Card>
        <CardContent className="p-4">
          <form method="GET" className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <input
                type="text"
                name="search"
                aria-label="Search grievances"
                defaultValue={search || ''}
                placeholder="Search reference, title, or address"
                className="h-9 w-full pl-9 pr-3 rounded-lg border border-black/15 text-xs text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-700/30 focus-visible:border-gov-700"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                name="status"
                aria-label="Filter by status"
                defaultValue={status || 'ALL'}
                className="h-9 px-3 rounded-lg border border-black/15 text-xs text-ink bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-700/30 focus-visible:border-gov-700"
              >
                <option value="ALL">All statuses</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="UNDER_REVIEW">Under review</option>
                <option value="ASSIGNED">Assigned</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="AWAITING_CITIZEN_RESPONSE">Action needed</option>
                <option value="RESOLVED">Resolved</option>
                <option value="REJECTED">Rejected</option>
                <option value="REOPENED">Reopened</option>
              </select>

              <Button type="submit" variant="secondary" size="sm">
                <Filter className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Filter</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Grievances List */}
      {complaints.length === 0 ? (
        <Card className="p-10 text-center space-y-2">
          <FileText className="mx-auto h-8 w-8 text-ink-muted" strokeWidth={1.5} />
          <h3 className="text-sm font-medium text-ink">No complaints found</h3>
          <p className="text-xs text-ink-secondary">
            {search || status ? 'Try clearing your search filters.' : 'You have not submitted any complaints yet.'}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
            {complaints.map((c) => (
              <div
                key={c.id}
                className="p-4 sm:p-5 hover:bg-neutral-50/80 transition-colors duration-150 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {c.images.length > 0 && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.images[0].storageUrl}
                      alt="Evidence thumbnail"
                      className="h-14 w-14 rounded-lg object-cover border border-black/[0.08] flex-shrink-0 hidden sm:block"
                    />
                  )}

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
                        <span className="text-ink-muted">{c.department.name}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 w-full md:w-auto flex justify-end">
                  <Link
                    href={`/citizen/complaints/${c.id}`}
                    className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full md:w-auto' })}
                  >
                    <span>View docket</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 text-xs text-ink-muted font-mono tabular-nums">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                {page > 1 && (
                  <Link
                    href={buildPageHref(page - 1)}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Previous
                  </Link>
                )}
                {page < totalPages && (
                  <Link
                    href={buildPageHref(page + 1)}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  >
                    Next
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
