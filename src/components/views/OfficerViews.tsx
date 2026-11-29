import React from 'react';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { DocketStamp, FraudRiskBadge, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { StatusTimeline, type StatusHistoryItem } from '@/components/complaints/StatusTimeline';
import { DuplicateMatchCard, type DuplicateMatchItem } from '@/components/complaints/DuplicateMatchCard';
import { FraudRiskMeter } from '@/components/complaints/FraudRiskMeter';
import { OfficerActionConsole } from '@/components/complaints/OfficerActionConsole';
import { MetricCard, PaginationControls, StatusSelectOptions } from './SharedUI';
import { formatDate } from '@/lib/utils';
import {
  OPEN_COMPLAINT_STATUSES,
  type ComplaintStatus,
  type FraudRiskLevel,
  type Priority,
} from '@/types';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  Clock,
  CopyCheck,
  ExternalLink,
  Filter,
  MapPin,
  Route,
  Search,
  User,
  UserCheck,
} from 'lucide-react';

const LeafletComplaintMap = nextDynamic(
  () => import('@/components/maps/LeafletComplaintMap'),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 w-full rounded-xl bg-neutral-100 flex items-center justify-center text-xs text-ink-muted">
        Loading map…
      </div>
    ),
  }
);

export function OfficerNoDepartmentCard() {
  return (
    <Card className="p-8 text-center space-y-2">
      <h1 className="text-lg font-medium text-ink">No department assigned</h1>
      <p className="text-sm text-ink-secondary">
        Your officer profile is not linked to a municipal department. Contact an administrator to activate your queue.
      </p>
    </Card>
  );
}

export function OfficerOverview({
  employeeId,
  userName,
  departmentName,
  pendingReview,
  inProgress,
  duplicatesCount,
  highFraudRiskCount,
  urgentComplaints,
  suspiciousComplaints,
}: {
  employeeId: string;
  userName: string;
  departmentName: string;
  pendingReview: number;
  inProgress: number;
  duplicatesCount: number;
  highFraudRiskCount: number;
  urgentComplaints: Array<{
    id: string;
    referenceNumber: string;
    status: string;
    priority: string;
    title: string;
    citizen: { name: string };
  }>;
  suspiciousComplaints: Array<{
    id: string;
    referenceNumber: string;
    status: string;
    fraudRiskLevel: string | null;
    fraudRiskScore: number | null;
    title: string;
    aiExplanation: string | null;
    citizen: { name: string };
  }>;
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted font-mono">
            <span>{employeeId}</span>
            <span>·</span>
            <span>{userName}</span>
          </div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">{departmentName}</h1>
          <p className="text-sm text-ink-secondary">Active redressal and field verification queue</p>
        </div>

        <Link href="/officer/complaints" className={buttonVariants({ variant: 'primary', size: 'md' })}>
          <Briefcase className="h-4 w-4" strokeWidth={1.5} />
          <span>Open queue</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Pending review" value={pendingReview} valueClassName="text-amber-800" />
        <MetricCard label="In progress" value={inProgress} valueClassName="text-gov-900" />
        <MetricCard label="Duplicate-flagged" value={duplicatesCount} />
        <MetricCard label="High risk flags" value={highFraudRiskCount} valueClassName="text-red-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-ink">High priority queue</h2>
            <Link
              href="/officer/complaints?priority=HIGH"
              className="text-xs font-medium text-gov-900 hover:underline inline-flex items-center gap-1"
            >
              <span>View queue</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          {urgentComplaints.length === 0 ? (
            <Card className="p-6 text-center text-xs text-ink-muted">
              No high or urgent grievances pending.
            </Card>
          ) : (
            <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
              {urgentComplaints.map((c) => (
                <div key={c.id} className="p-4 space-y-2 hover:bg-neutral-50/80 transition-colors duration-150">
                  <div className="flex items-center justify-between gap-2">
                    <DocketStamp referenceNumber={c.referenceNumber} status={c.status as ComplaintStatus} />
                    <PriorityBadge priority={c.priority as Priority} />
                  </div>
                  <h3 className="text-sm font-medium text-ink line-clamp-1">{c.title}</h3>
                  <div className="flex items-center justify-between text-xs text-ink-secondary pt-0.5">
                    <span>{c.citizen.name}</span>
                    <Link
                      href={`/officer/complaints/${c.id}`}
                      className="font-medium text-gov-900 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-ink">Advisory risk review</h2>
            <Link
              href="/officer/complaints?riskLevel=HIGH"
              className="text-xs font-medium text-gov-900 hover:underline inline-flex items-center gap-1"
            >
              <span>View high risk</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          {suspiciousComplaints.length === 0 ? (
            <Card className="p-6 text-center text-xs text-ink-muted">
              No suspicious submissions flagged for this department.
            </Card>
          ) : (
            <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
              {suspiciousComplaints.map((c) => (
                <div key={c.id} className="p-4 space-y-2 hover:bg-neutral-50/80 transition-colors duration-150">
                  <div className="flex items-center justify-between gap-2">
                    <DocketStamp referenceNumber={c.referenceNumber} status={c.status as ComplaintStatus} />
                    <FraudRiskBadge
                      level={c.fraudRiskLevel as FraudRiskLevel}
                      score={c.fraudRiskScore}
                    />
                  </div>
                  <h3 className="text-sm font-medium text-ink line-clamp-1">{c.title}</h3>
                  <p className="text-xs text-ink-secondary line-clamp-1">
                    {c.aiExplanation || 'Requires manual field verification.'}
                  </p>
                  <div className="flex items-center justify-between text-xs text-ink-secondary pt-0.5">
                    <span>{c.citizen.name}</span>
                    <Link
                      href={`/officer/complaints/${c.id}`}
                      className="font-medium text-red-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Audit</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function OfficerQueueView({
  total,
  complaints,
  page,
  totalPages,
  status,
  priority,
  riskLevel,
  search,
}: {
  total: number;
  complaints: Array<{
    id: string;
    referenceNumber: string;
    title: string;
    status: string;
    priority: string;
    fraudRiskLevel: string | null;
    fraudRiskScore: number | null;
    createdAt: Date;
    category: { name: string } | null;
    citizen: { name: string; email: string; phone: string | null };
    _count: { matchesAsSource: number; matchesAsTarget: number };
  }>;
  page: number;
  totalPages: number;
  status?: ComplaintStatus;
  priority?: Priority;
  riskLevel?: FraudRiskLevel;
  search?: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Department queue <span className="font-mono text-base text-ink-muted tabular-nums">({total})</span>
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Inspect evidence, review duplicate clusters and risk flags, and update docket status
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
                aria-label="Search reference, title, or address"
                defaultValue={search || ''}
                placeholder="Search reference or incident"
                className="h-9 w-full pl-9 pr-3 rounded-lg border border-black/15 text-xs text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-700/30 focus-visible:border-gov-700"
              />
            </div>

            <select
              name="status"
              aria-label="Filter by status"
              defaultValue={status || 'ALL'}
              className="h-9 px-3 rounded-lg border border-black/15 text-xs text-ink bg-white"
            >
              <StatusSelectOptions />
            </select>

            <select
              name="priority"
              aria-label="Filter by priority"
              defaultValue={priority || 'ALL'}
              className="h-9 px-3 rounded-lg border border-black/15 text-xs text-ink bg-white"
            >
              <option value="ALL">All priorities</option>
              <option value="URGENT">Urgent</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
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
                <th className="px-4 py-3">Title &amp; category</th>
                <th className="px-4 py-3">Citizen</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Risk &amp; duplicates</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {complaints.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-ink-muted">
                    No complaints match the active filters.
                  </td>
                </tr>
              ) : (
                complaints.map((c) => {
                  const totalMatches = c._count.matchesAsSource + c._count.matchesAsTarget;
                  return (
                    <tr key={c.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                      <td className="px-4 py-3.5 whitespace-nowrap space-y-1">
                        <DocketStamp referenceNumber={c.referenceNumber} status={c.status as ComplaintStatus} />
                        <span className="text-xs text-ink-muted font-mono tabular-nums block">
                          {formatDate(c.createdAt)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 max-w-xs">
                        <span className="font-medium text-ink line-clamp-1 block">{c.title}</span>
                        <span className="text-xs text-ink-muted">{c.category?.name || 'General civic'}</span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="text-ink font-medium block">{c.citizen.name}</span>
                        <span className="text-xs text-ink-muted block font-mono">
                          {c.citizen.phone || c.citizen.email}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <PriorityBadge priority={c.priority as Priority} />
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <StatusBadge status={c.status as ComplaintStatus} />
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex flex-col items-start gap-1">
                          <FraudRiskBadge
                            level={c.fraudRiskLevel as FraudRiskLevel}
                            score={c.fraudRiskScore}
                          />
                          {totalMatches > 0 && (
                            <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-amber-800">
                              <CopyCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                              {totalMatches} linked
                            </span>
                          )}
                        </div>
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <PaginationControls
          page={page}
          totalPages={totalPages}
          totalCount={total}
          basePath="/officer/complaints"
          query={{ status, priority, riskLevel, search }}
          borderTop
        />
      </div>
    </div>
  );
}

export interface OfficerComplaintReviewData {
  id: string;
  referenceNumber: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  aiCategory: string | null;
  aiConfidence: number | null;
  aiExplanation: string | null;
  fraudRiskScore: number | null;
  fraudRiskLevel: string | null;
  resolvedAt: Date | null;
  createdAt: Date;
  citizen: { name: string; email: string; phone: string | null };
  category: { name: string } | null;
  department: { name: string } | null;
  assignedOfficer: { employeeId: string; user: { name: string } } | null;
  images: Array<{ id: string; storageUrl: string; fileName: string; fileSize: number }>;
  statusHistory: StatusHistoryItem[];
}

export function OfficerReviewView({
  complaint,
  modelProvider,
  flagReasons,
  recommendedAction,
  formattedMatches,
}: {
  complaint: OfficerComplaintReviewData;
  modelProvider?: string | null;
  flagReasons: string[];
  recommendedAction: string | null;
  formattedMatches: DuplicateMatchItem[];
}) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/officer/complaints" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          <ArrowLeft className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Back to queue</span>
        </Link>
        <span className="text-xs font-mono text-ink-muted">Case ID: {complaint.id}</span>
      </div>

      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <DocketStamp
              referenceNumber={complaint.referenceNumber}
              status={complaint.status as ComplaintStatus}
              className="text-sm px-2.5 py-1"
            />
            <StatusBadge status={complaint.status as ComplaintStatus} />
            <PriorityBadge priority={complaint.priority as Priority} />
            <FraudRiskBadge
              level={complaint.fraudRiskLevel as FraudRiskLevel}
              score={complaint.fraudRiskScore}
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-ink-muted font-mono tabular-nums">
            <Calendar className="h-4 w-4" strokeWidth={1.5} />
            <span>Submitted {formatDate(complaint.createdAt)}</span>
          </div>
        </div>

        <h1 className="text-xl sm:text-2xl font-medium text-ink leading-snug">{complaint.title}</h1>

        <p className="text-sm text-ink-secondary leading-relaxed bg-neutral-50 p-4 rounded-lg border border-black/[0.06]">
          {complaint.description}
        </p>

        <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <strong className="font-medium text-ink">{complaint.citizen.name}</strong>
          </span>
          <span className="font-mono text-ink-muted">{complaint.citizen.email}</span>
          {complaint.citizen.phone && <span className="font-mono text-ink-muted">{complaint.citizen.phone}</span>}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Route className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span>Classification and routing summary</span>
                </CardTitle>
                <span className="text-xs font-mono text-ink-muted">
                  {modelProvider || 'Deterministic classifier'}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-neutral-50 p-4 rounded-lg border border-black/[0.06]">
                <div>
                  <span className="text-ink-muted block">Predicted category</span>
                  <span className="font-medium text-ink text-sm mt-0.5 block">
                    {complaint.aiCategory || complaint.category?.name || 'General civic'}
                  </span>
                </div>
                <div>
                  <span className="text-ink-muted block">Confidence</span>
                  <span className="font-mono font-medium tabular-nums text-emerald-800 text-sm mt-0.5 block">
                    {complaint.aiConfidence != null ? `${Math.round(complaint.aiConfidence * 100)}%` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-ink-muted block">Priority</span>
                  <span className="font-medium text-ink text-sm mt-0.5 block">
                    {complaint.priority.charAt(0) + complaint.priority.slice(1).toLowerCase()}
                  </span>
                </div>
              </div>

              {complaint.aiExplanation && (
                <p className="text-ink-secondary leading-relaxed bg-neutral-50/70 p-3.5 rounded-lg border border-black/[0.06]">
                  <strong className="font-medium text-ink">Rationale:</strong> {complaint.aiExplanation}
                </p>
              )}
            </CardContent>
          </Card>

          <FraudRiskMeter
            score={complaint.fraudRiskScore}
            level={complaint.fraudRiskLevel as FraudRiskLevel}
            reasons={flagReasons}
            recommendedAction={recommendedAction}
            showOfficerControls={true}
          />

          <DuplicateMatchCard matches={formattedMatches} basePath="/officer/complaints" />

          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Geographic verification</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-ink bg-neutral-50 p-3 rounded-lg border border-black/[0.06]">
                {complaint.address}
              </p>

              {complaint.latitude != null && complaint.longitude != null && (
                <LeafletComplaintMap
                  latitude={complaint.latitude}
                  longitude={complaint.longitude}
                  title={complaint.title}
                  address={complaint.address}
                />
              )}
            </CardContent>
          </Card>

          {complaint.images.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">
                  Submitted photo evidence ({complaint.images.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {complaint.images.map((img) => (
                    <div key={img.id} className="rounded-lg border border-black/[0.08] overflow-hidden bg-neutral-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.storageUrl} alt={img.fileName} className="h-56 w-full object-cover" />
                      <div className="px-3 py-2 text-xs text-ink-secondary flex justify-between items-center bg-white border-t border-black/[0.06]">
                        <span className="truncate max-w-[200px]">{img.fileName}</span>
                        <span className="font-mono tabular-nums text-ink-muted">
                          {Math.round(img.fileSize / 1024)} KB
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Audit timeline and remarks</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTimeline
                history={complaint.statusHistory}
                currentStatus={complaint.status as ComplaintStatus}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <OfficerActionConsole
            complaintId={complaint.id}
            currentStatus={complaint.status as ComplaintStatus}
          />

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Assignment details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div>
                <span className="text-ink-muted block">Department</span>
                <span className="font-medium text-ink">{complaint.department?.name || 'Unassigned'}</span>
              </div>

              {complaint.assignedOfficer && (
                <div className="pt-3 border-t border-black/[0.06]">
                  <span className="text-ink-muted block">Assigned officer</span>
                  <span className="font-medium text-ink">{complaint.assignedOfficer.user.name}</span>
                  <span className="text-xs text-ink-muted block font-mono">
                    {complaint.assignedOfficer.employeeId}
                  </span>
                </div>
              )}

              {complaint.resolvedAt && (
                <div className="pt-3 border-t border-black/[0.06]">
                  <span className="text-ink-muted block">Resolved at</span>
                  <span className="font-mono tabular-nums text-emerald-800">
                    {formatDate(complaint.resolvedAt)}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function OfficerWorkloadView({
  headingDepartment,
  showDepartmentPerCard,
  officers,
}: {
  headingDepartment: string;
  showDepartmentPerCard: boolean;
  officers: Array<{
    id: string;
    employeeId: string;
    designation: string | null;
    user: { name: string };
    department: { name: string };
    complaintsAssigned: Array<{ status: string }>;
  }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">Department workload</h1>
        <p className="text-xs text-ink-secondary mt-1">
          {headingDepartment} · Active ticket allocation across officers
        </p>
      </div>

      {officers.length === 0 ? (
        <Card className="p-8 text-center text-sm text-ink-muted">
          No officers found for this department.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {officers.map((officer) => {
            const totalAssigned = officer.complaintsAssigned.length;
            const activeCases = officer.complaintsAssigned.filter((c) =>
              OPEN_COMPLAINT_STATUSES.includes(c.status as ComplaintStatus)
            ).length;
            const resolvedCases = officer.complaintsAssigned.filter((c) => c.status === 'RESOLVED').length;

            return (
              <Card key={officer.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-sm">{officer.user.name}</CardTitle>
                      <p className="text-xs text-ink-muted font-mono mt-0.5">
                        {officer.employeeId} · {officer.designation || 'Field officer'}
                      </p>
                      {showDepartmentPerCard && (
                        <p className="text-xs text-ink-secondary mt-0.5">{officer.department.name}</p>
                      )}
                    </div>
                    <UserCheck className="h-4 w-4 text-ink-muted flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted">Active workload</span>
                    <span className="font-mono font-medium tabular-nums text-amber-800 text-sm">
                      {activeCases}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted">Resolved</span>
                    <span className="font-mono font-medium tabular-nums text-emerald-800 text-sm">
                      {resolvedCases}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-2.5 border-t border-black/[0.06]">
                    <span className="text-ink-muted">Lifetime assigned</span>
                    <span className="font-mono font-medium tabular-nums text-ink">{totalAssigned}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
