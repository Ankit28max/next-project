import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge, DocketStamp, FraudRiskBadge, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { MetricCard, PaginationControls, StatusSelectOptions } from './SharedUI';
import { formatDate } from '@/lib/utils';
import {
  OPEN_COMPLAINT_STATUSES,
  type ComplaintStatus,
  type FraudRiskLevel,
  type Priority,
} from '@/types';
import {
  Activity,
  Building2,
  ExternalLink,
  FileText,
  Filter,
  Mail,
  Phone,
  PieChart,
  Search,
  Tag,
  Users,
  Workflow,
} from 'lucide-react';

export function AdminOverview({
  totalCount,
  openQueueCount,
  inProgressCount,
  resolvedCount,
  avgResolutionHours,
  duplicateCount,
  highFraudRiskCount,
  deptStats,
  catStats,
  recentAuditLogs,
}: {
  totalCount: number;
  openQueueCount: number;
  inProgressCount: number;
  resolvedCount: number;
  avgResolutionHours: number;
  duplicateCount: number;
  highFraudRiskCount: number;
  deptStats: Array<{ id: string; code: string; name: string; _count: { complaints: number; officers: number } }>;
  catStats: Array<{ id: string; name: string; _count: { complaints: number } }>;
  recentAuditLogs: Array<{
    id: string;
    action: string;
    entityType: string;
    createdAt: Date;
    actor: { name: string; role: string } | null;
  }>;
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">Governance overview</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Department capacity, resolution pace, duplicate correlations, and advisory risk flags
          </p>
        </div>

        <Link href="/admin/complaints" className={buttonVariants({ variant: 'primary', size: 'md' })}>
          <FileText className="h-4 w-4" strokeWidth={1.5} />
          <span>All grievances</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <MetricCard compact label="Total" value={totalCount} />
        <MetricCard compact label="Pending" value={openQueueCount} valueClassName="text-gov-900" />
        <MetricCard compact label="In progress" value={inProgressCount} valueClassName="text-amber-800" />
        <MetricCard compact label="Resolved" value={resolvedCount} valueClassName="text-emerald-800" />
        <MetricCard
          compact
          label="Avg resolution"
          value={avgResolutionHours > 0 ? `${avgResolutionHours}h` : '—'}
        />
        <MetricCard compact label="Duplicates" value={duplicateCount} />
        <MetricCard
          compact
          label="High risk"
          value={highFraudRiskCount}
          valueClassName="text-red-800"
          cardClassName="border-red-200/80 bg-red-50/40"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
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
                      {dept.name} <span className="font-mono text-ink-muted">({dept.code})</span>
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
                    <span className="font-medium text-ink block font-mono">{log.action}</span>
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

export function AdminComplaintsView({
  total,
  complaints,
  departments,
  page,
  totalPages,
  departmentId,
  status,
  riskLevel,
  search,
}: {
  total: number;
  complaints: Array<{
    id: string;
    referenceNumber: string;
    title: string;
    status: string;
    fraudRiskLevel: string | null;
    fraudRiskScore: number | null;
    createdAt: Date;
    department: { name: string } | null;
    citizen: { name: string };
    assignedOfficer: { user: { name: string } } | null;
  }>;
  departments: Array<{ id: string; code: string; name: string }>;
  page: number;
  totalPages: number;
  departmentId?: string;
  status?: ComplaintStatus;
  riskLevel?: FraudRiskLevel;
  search?: string;
}) {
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
              <StatusSelectOptions />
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

        <PaginationControls
          page={page}
          totalPages={totalPages}
          basePath="/admin/complaints"
          query={{ departmentId, status, riskLevel, search }}
          borderTop
        />
      </div>
    </div>
  );
}

export function AdminDepartmentsView({
  departments,
}: {
  departments: Array<{
    id: string;
    code: string;
    name: string;
    description: string;
    jurisdiction: string | null;
    _count: { officers: number; complaints: number };
    officers: Array<{ user: { name: string } }>;
  }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">Municipal departments</h1>
        <p className="text-xs text-ink-secondary mt-1">Jurisdiction overview, assigned staff, and case volume</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {departments.map((dept) => (
          <Card key={dept.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-medium text-ink bg-neutral-100 px-2 py-0.5 rounded border border-black/[0.08]">
                  {dept.code}
                </span>
                <CardTitle className="text-sm">{dept.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <p className="text-ink-secondary leading-relaxed">{dept.description}</p>

              {dept.jurisdiction && (
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-black/[0.06] text-ink-secondary">
                  <strong className="font-medium text-ink">Jurisdiction:</strong> {dept.jurisdiction}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-black/[0.06] text-ink-secondary">
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span className="tabular-nums">
                    <strong className="font-medium text-ink">{dept._count.officers}</strong> officers
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Workflow className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span className="tabular-nums">
                    <strong className="font-medium text-ink">{dept._count.complaints}</strong> complaints
                  </span>
                </div>
              </div>

              {dept.officers.length > 0 && (
                <div className="pt-2 text-ink-muted">
                  <span className="font-medium text-ink">Staff: </span>
                  {dept.officers.map((o) => o.user.name).join(', ')}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AdminOfficersView({
  officers,
}: {
  officers: Array<{
    id: string;
    employeeId: string;
    designation: string | null;
    active: boolean;
    user: { name: string; email: string; phone: string | null };
    department: { name: string };
    complaintsAssigned: Array<{ status: string }>;
  }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">Department officers</h1>
        <p className="text-xs text-ink-secondary mt-1">
          Field engineers, inspectors, and grievance officers with live queue counts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {officers.map((off) => {
          const activeWorkload = off.complaintsAssigned.filter((c) =>
            OPEN_COMPLAINT_STATUSES.includes(c.status as ComplaintStatus)
          ).length;
          const resolvedCount = off.complaintsAssigned.filter((c) => c.status === 'RESOLVED').length;

          return (
            <Card key={off.id}>
              <CardContent className="p-5 space-y-4 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-mono text-xs text-ink-muted">{off.employeeId}</span>
                    <h2 className="font-medium text-ink text-sm">{off.user.name}</h2>
                    <p className="text-ink-secondary">{off.designation || 'Field officer'}</p>
                  </div>
                  <Badge variant={off.active ? 'success' : 'default'}>
                    {off.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 border border-black/[0.06] space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-ink">
                    <Building2 className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                    <span>{off.department.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <Mail className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                    <span className="font-mono truncate">{off.user.email}</span>
                  </div>
                  {off.user.phone && (
                    <div className="flex items-center gap-2 text-ink-secondary">
                      <Phone className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                      <span className="font-mono">{off.user.phone}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/[0.06]">
                  <div>
                    <span className="text-ink-muted block">Active queue</span>
                    <span className="text-lg font-medium text-amber-800 font-mono tabular-nums">
                      {activeWorkload}
                    </span>
                  </div>
                  <div>
                    <span className="text-ink-muted block">Resolved</span>
                    <span className="text-lg font-medium text-emerald-800 font-mono tabular-nums">
                      {resolvedCount}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function AdminRoutingView({
  rules,
  categories,
}: {
  rules: Array<{
    id: string;
    keywords: string;
    priority: string;
    department: { name: string; code: string };
    category: { name: string } | null;
  }>;
  categories: Array<{
    id: string;
    code: string;
    name: string;
    description: string;
    defaultPriority: string;
    defaultDepartment: { name: string } | null;
  }>;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">Routing rules and categories</h1>
        <p className="text-xs text-ink-secondary mt-1">
          Active keyword rules and civic categories used by the department routing engine
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-ink flex items-center gap-2">
          <Workflow className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Keyword routing rules ({rules.length})</span>
        </h2>

        <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                  <th className="px-4 py-3">Trigger keywords</th>
                  <th className="px-4 py-3">Target department</th>
                  <th className="px-4 py-3">Associated category</th>
                  <th className="px-4 py-3">Default priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {rules.map((rule) => (
                  <tr key={rule.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-ink bg-neutral-100 px-2 py-1 rounded border border-black/[0.06]">
                        {rule.keywords}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="font-medium text-ink inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                        {rule.department.name} ({rule.department.code})
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-ink-secondary">
                      {rule.category?.name || 'Any category'}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <PriorityBadge priority={rule.priority as Priority} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-ink flex items-center gap-2">
          <Tag className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Active civic categories ({categories.length})</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Card key={cat.id}>
              <CardContent className="p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-ink-muted bg-neutral-100 px-2 py-0.5 rounded border border-black/[0.06]">
                    {cat.code}
                  </span>
                  <PriorityBadge priority={cat.defaultPriority as Priority} />
                </div>
                <h3 className="font-medium text-ink text-sm">{cat.name}</h3>
                <p className="text-ink-secondary leading-relaxed">{cat.description}</p>
                <div className="pt-2 border-t border-black/[0.06] text-ink-muted">
                  <span>Default department: </span>
                  <span className="font-medium text-ink">
                    {cat.defaultDepartment?.name || 'General administration'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminUsersView({
  totalUsers,
  users,
}: {
  totalUsers: number;
  users: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
    officerProfile: { employeeId: string; department: { name: string } } | null;
    _count: { complaintsSubmitted: number };
  }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          User directory{' '}
          <span className="font-mono text-base text-ink-muted tabular-nums">({totalUsers})</span>
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Showing latest {users.length} accounts across citizens, officers, and administrators
        </p>
      </div>

      <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                <th className="px-4 py-3">Name &amp; email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Department / profile</th>
                <th className="px-4 py-3 text-right">Grievances filed</th>
                <th className="px-4 py-3 text-right">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                  <td className="px-4 py-3.5">
                    <span className="font-medium text-ink block">{u.name}</span>
                    <span className="text-xs text-ink-muted font-mono">{u.email}</span>
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Badge
                      variant={
                        u.role === 'ADMIN' ? 'danger' : u.role === 'OFFICER' ? 'info' : 'default'
                      }
                    >
                      {u.role.charAt(0) + u.role.slice(1).toLowerCase()}
                    </Badge>
                  </td>

                  <td className="px-4 py-3.5">
                    {u.officerProfile ? (
                      <div>
                        <span className="font-medium text-ink block">
                          {u.officerProfile.department.name}
                        </span>
                        <span className="text-xs text-ink-muted font-mono">
                          {u.officerProfile.employeeId}
                        </span>
                      </div>
                    ) : u.role === 'ADMIN' ? (
                      <span className="text-ink-secondary">System administrator</span>
                    ) : (
                      <span className="text-ink-muted">Citizen account</span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums text-ink text-right">
                    {u._count.complaintsSubmitted}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-ink-muted font-mono tabular-nums text-right">
                    {formatDate(u.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminAuditView({
  totalLogs,
  logs,
}: {
  totalLogs: number;
  logs: Array<{
    id: string;
    createdAt: Date;
    action: string;
    entityType: string;
    entityId: string | null;
    metadata: unknown;
    ipAddress: string | null;
    actor: { name: string; role: string; email: string } | null;
  }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Audit log{' '}
          <span className="font-mono text-base text-ink-muted tabular-nums">({totalLogs})</span>
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Showing latest {logs.length} recorded administrative actions, status transitions, and security events
        </p>
      </div>

      <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">Actor</th>
                <th className="px-4 py-3">Target entity</th>
                <th className="px-4 py-3">Metadata</th>
                <th className="px-4 py-3">IP address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-ink-muted">
                    No audit events recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                    <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums text-ink-muted">
                      {formatDate(log.createdAt)}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="font-mono font-medium text-ink bg-neutral-100 px-2 py-0.5 rounded border border-black/[0.06]">
                        {log.action}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {log.actor ? (
                        <div>
                          <span className="font-medium text-ink block">{log.actor.name}</span>
                          <span className="text-xs text-ink-muted font-mono">
                            {log.actor.email} ({log.actor.role})
                          </span>
                        </div>
                      ) : (
                        <span className="text-ink-muted font-mono">System</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap font-mono text-ink-secondary">
                      {log.entityType}
                      {log.entityId && (
                        <span className="text-xs text-ink-muted block truncate max-w-[140px]">
                          {log.entityId}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 max-w-xs font-mono text-ink-secondary">
                      {log.metadata ? (
                        <pre className="bg-neutral-50 p-2 rounded border border-black/[0.06] text-[11px] overflow-x-auto max-h-20">
                          {JSON.stringify(log.metadata, null, 2)}
                        </pre>
                      ) : (
                        <span className="text-ink-muted">—</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums text-ink-muted">
                      {log.ipAddress || '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
