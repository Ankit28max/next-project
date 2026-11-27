import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { Card, CardContent } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { DocketStamp, FraudRiskBadge, StatusBadge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { ComplaintStatus, FraudRiskLevel } from '@/types';
import { ExternalLink, Filter, Search } from 'lucide-react';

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
const VALID_RISKS: FraudRiskLevel[] = ['LOW', 'MEDIUM', 'HIGH'];

interface Props {
  searchParams: {
    departmentId?: string;
    status?: string;
    riskLevel?: string;
    search?: string;
    page?: string;
  };
}

export default async function AdminComplaintsPage({ searchParams }: Props) {
  const departmentId =
    searchParams.departmentId && searchParams.departmentId !== 'ALL'
      ? searchParams.departmentId
      : undefined;
  const status =
    searchParams.status && VALID_STATUSES.includes(searchParams.status as ComplaintStatus)
      ? (searchParams.status as ComplaintStatus)
      : undefined;
  const riskLevel =
    searchParams.riskLevel && VALID_RISKS.includes(searchParams.riskLevel as FraudRiskLevel)
      ? (searchParams.riskLevel as FraudRiskLevel)
      : undefined;
  const search = searchParams.search?.trim() || undefined;
  const parsedPage = parseInt(searchParams.page || '1', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 20;
  const skip = (page - 1) * limit;

  const where: any = {};
  if (departmentId) where.departmentId = departmentId;
  if (status) where.status = status;
  if (riskLevel) where.fraudRiskLevel = riskLevel;

  if (search) {
    where.OR = [
      { referenceNumber: { contains: search, mode: 'insensitive' } },
      { title: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [total, complaints, departments] = await Promise.all([
    prisma.complaint.count({ where }),
    prisma.complaint.findMany({
      where,
      include: {
        department: { select: { name: true } },
        category: { select: { name: true } },
        citizen: { select: { name: true, email: true } },
        assignedOfficer: { select: { user: { select: { name: true } } } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.department.findMany({
      select: { id: true, code: true, name: true },
      orderBy: { name: 'asc' },
    }),
  ]);

  const totalPages = Math.ceil(total / limit);

  const buildPageHref = (nextPage: number) => {
    const params = new URLSearchParams();
    params.set('page', String(nextPage));
    if (departmentId) params.set('departmentId', departmentId);
    if (status) params.set('status', status);
    if (riskLevel) params.set('riskLevel', riskLevel);
    if (search) params.set('search', search);
    return `/admin/complaints?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          All grievances <span className="font-mono text-base text-ink-muted tabular-nums">({total})</span>
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          System-wide directory across all municipal departments
        </p>
      </div>

      {/* Filter and Search Bar */}
      <Card>
        <CardContent className="p-4">
          <form method="GET" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="relative lg:col-span-2">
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

            <select
              name="departmentId"
              aria-label="Filter by department"
              defaultValue={departmentId || 'ALL'}
              className="h-9 px-3 rounded-lg border border-black/15 text-xs text-ink bg-white"
            >
              <option value="ALL">All departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>

            <select
              name="status"
              aria-label="Filter by status"
              defaultValue={status || 'ALL'}
              className="h-9 px-3 rounded-lg border border-black/15 text-xs text-ink bg-white"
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

            <select
              name="riskLevel"
              aria-label="Filter by risk level"
              defaultValue={riskLevel || 'ALL'}
              className="h-9 px-3 rounded-lg border border-black/15 text-xs text-ink bg-white"
            >
              <option value="ALL">All risk levels</option>
              <option value="HIGH">High risk</option>
              <option value="MEDIUM">Medium risk</option>
              <option value="LOW">Low risk</option>
            </select>

            <Button type="submit" variant="secondary" size="sm" className="w-full">
              <Filter className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Filter</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Table */}
      <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                <th className="px-4 py-3">Docket &amp; date</th>
                <th className="px-4 py-3">Title &amp; citizen</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Assigned officer</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Risk</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {complaints.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-ink-muted">
                    No grievances match the active filters.
                  </td>
                </tr>
              ) : (
                complaints.map((c) => (
                  <tr key={c.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                    <td className="px-4 py-3.5 whitespace-nowrap space-y-1">
                      <DocketStamp referenceNumber={c.referenceNumber} status={c.status as ComplaintStatus} />
                      <span className="text-xs text-ink-muted font-mono tabular-nums block">
                        {formatDate(c.createdAt)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 max-w-xs">
                      <span className="font-medium text-ink block truncate">{c.title}</span>
                      <span className="text-xs text-ink-muted">{c.citizen.name}</span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-ink">
                      {c.department?.name || 'Unassigned'}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-ink-secondary">
                      {c.assignedOfficer?.user.name || 'Unassigned'}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={c.status as ComplaintStatus} />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <FraudRiskBadge
                        level={c.fraudRiskLevel as FraudRiskLevel}
                        score={c.fraudRiskScore}
                      />
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <Link
                        href={`/officer/complaints/${c.id}`}
                        className={buttonVariants({ variant: 'outline', size: 'sm' })}
                      >
                        <span>Inspect</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-black/[0.08] flex items-center justify-between text-xs text-ink-muted font-mono tabular-nums">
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
    </div>
  );
}
