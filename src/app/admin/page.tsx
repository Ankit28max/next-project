import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';
import { Activity, Building2, FileText, PieChart } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  let totalCount = 0;
  let openQueueCount = 0;
  let inProgressCount = 0;
  let resolvedCount = 0;
  let highFraudRiskCount = 0;
  let duplicateCount = 0;
  let deptStats: any[] = [];
  let catStats: any[] = [];
  let resolvedComplaints: any[] = [];
  let recentAuditLogs: any[] = [];

  try {
    const results = await Promise.all([
      prisma.complaint.count(),
      prisma.complaint.count({
        where: {
          status: {
            in: ['SUBMITTED', 'UNDER_REVIEW', 'ASSIGNED', 'AWAITING_CITIZEN_RESPONSE', 'REOPENED'],
          },
        },
      }),
      prisma.complaint.count({ where: { status: 'IN_PROGRESS' } }),
      prisma.complaint.count({ where: { status: 'RESOLVED' } }),
      prisma.complaint.count({ where: { fraudRiskLevel: 'HIGH' } }),
      prisma.complaint.count({ where: { duplicateScore: { gte: 0.6 } } }),
      prisma.department.findMany({
        include: {
          _count: { select: { complaints: true, officers: true } },
        },
        orderBy: { name: 'asc' },
      }),
      prisma.complaintCategory.findMany({
        include: {
          _count: { select: { complaints: true } },
        },
        orderBy: { name: 'asc' },
      }),
      prisma.complaint.findMany({
        where: { status: 'RESOLVED', resolvedAt: { not: null } },
        select: { createdAt: true, resolvedAt: true },
        orderBy: { resolvedAt: 'desc' },
        take: 200,
      }),
      prisma.auditLog.findMany({
        include: { actor: { select: { name: true, role: true } } },
        orderBy: { createdAt: 'desc' },
        take: 6,
      }),
    ]);
    totalCount = results[0];
    openQueueCount = results[1];
    inProgressCount = results[2];
    resolvedCount = results[3];
    highFraudRiskCount = results[4];
    duplicateCount = results[5];
    deptStats = results[6];
    catStats = results[7];
    resolvedComplaints = results[8];
    recentAuditLogs = results[9];
  } catch (err: unknown) {
    console.warn('Admin dashboard DB query error:', err instanceof Error ? err.message : err);
  }

  let avgResolutionHours = 0;
  if (resolvedComplaints.length > 0) {
    const totalHours = resolvedComplaints.reduce((acc, curr) => {
      if (!curr.resolvedAt) return acc;
      const diffMs = new Date(curr.resolvedAt).getTime() - new Date(curr.createdAt).getTime();
      return acc + Math.max(0, diffMs) / (1000 * 60 * 60);
    }, 0);
    avgResolutionHours = Math.round((totalHours / resolvedComplaints.length) * 10) / 10;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            Governance overview
          </h1>
          <p className="text-sm text-ink-secondary mt-1">
            Department capacity, resolution pace, duplicate correlations, and advisory risk flags
          </p>
        </div>

        <Link
          href="/admin/complaints"
          className={buttonVariants({ variant: 'primary', size: 'md' })}
        >
          <FileText className="h-4 w-4" strokeWidth={1.5} />
          <span>All grievances</span>
        </Link>
      </div>

      {/* Metrics Row — Compact Tabular Figures */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <Card className="p-4">
          <span className="text-xs text-ink-muted block">Total</span>
          <span className="text-2xl font-medium tabular-nums text-ink mt-1.5 block leading-none">
            {totalCount}
          </span>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-ink-muted block">Pending</span>
          <span className="text-2xl font-medium tabular-nums text-gov-900 mt-1.5 block leading-none">
            {openQueueCount}
          </span>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-ink-muted block">In progress</span>
          <span className="text-2xl font-medium tabular-nums text-amber-800 mt-1.5 block leading-none">
            {inProgressCount}
          </span>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-ink-muted block">Resolved</span>
          <span className="text-2xl font-medium tabular-nums text-emerald-800 mt-1.5 block leading-none">
            {resolvedCount}
          </span>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-ink-muted block">Avg resolution</span>
          <span className="text-2xl font-medium tabular-nums text-ink mt-1.5 block leading-none">
            {avgResolutionHours > 0 ? `${avgResolutionHours}h` : '—'}
          </span>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-ink-muted block">Duplicates</span>
          <span className="text-2xl font-medium tabular-nums text-ink mt-1.5 block leading-none">
            {duplicateCount}
          </span>
        </Card>

        <Card className="p-4 border-red-200/80 bg-red-50/40">
          <span className="text-xs text-red-800 block">High risk</span>
          <span className="text-2xl font-medium tabular-nums text-red-800 mt-1.5 block leading-none">
            {highFraudRiskCount}
          </span>
        </Card>
      </div>

      {/* Asymmetric Two-Column Data Layout (7 / 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Department Workload Card */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm flex items-center gap-2">
              <Building2 className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <span>Complaints by department</span>
            </CardTitle>
            <Link href="/admin/departments" className="text-xs font-medium text-gov-900 hover:underline">
              Departments
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {deptStats.map((dept) => {
              const count = dept._count.complaints;
              const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;

              return (
                <div key={dept.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-ink">
                      {dept.name}{' '}
                      <span className="font-mono text-ink-muted">({dept.code})</span>
                    </span>
                    <span className="text-ink-muted font-mono tabular-nums flex-shrink-0">
                      {count} ({pct}%) · {dept._count.officers} staff
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <div
                      className="h-full bg-gov-900 rounded-full transition-[width] duration-500 ease-civic"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Complaints by Category Card */}
        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm flex items-center gap-2">
              <PieChart className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <span>By civic category</span>
            </CardTitle>
            <Link href="/admin/routing" className="text-xs font-medium text-gov-900 hover:underline">
              Routing rules
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {catStats.map((cat) => {
              const count = cat._count.complaints;
              const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;

              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-ink">{cat.name}</span>
                    <span className="text-ink-muted font-mono tabular-nums flex-shrink-0">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <div
                      className="h-full bg-neutral-700 rounded-full transition-[width] duration-500 ease-civic"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* System Audit Activity Strip */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm flex items-center gap-2">
            <Activity className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <span>Recent audit events</span>
          </CardTitle>
          <Link href="/admin/audit" className="text-xs font-medium text-gov-900 hover:underline">
            View full log
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          {recentAuditLogs.length === 0 ? (
            <p className="p-6 text-xs text-ink-muted text-center">No audit events recorded yet.</p>
          ) : (
            <div className="divide-y divide-black/[0.06] text-xs">
              {recentAuditLogs.map((log) => (
                <div key={log.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-medium text-ink block font-mono">
                      {log.action}
                    </span>
                    <span className="text-ink-secondary block truncate">
                      {log.actor?.name || 'System'} ({log.actor?.role || 'SYSTEM'}) · {log.entityType}
                    </span>
                  </div>
                  <time className="text-xs text-ink-muted font-mono tabular-nums flex-shrink-0">
                    {formatDate(log.createdAt)}
                  </time>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
