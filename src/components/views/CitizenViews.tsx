import React from 'react';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge, DocketStamp, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { StatusTimeline, type StatusHistoryItem } from '@/components/complaints/StatusTimeline';
import { ReopenComplaintButton } from '@/components/complaints/ReopenComplaintButton';
import { MarkNotificationsReadButton } from '@/components/complaints/MarkNotificationsReadButton';
import { EmptyState, MetricCard, PaginationControls, StatusSelectOptions } from './SharedUI';
import { formatDate } from '@/lib/utils';
import type { AuthUser, ComplaintStatus, Priority } from '@/types';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FilePlus2,
  FileText,
  Filter,
  Inbox,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  User,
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

export interface CitizenComplaintSummary {
  id: string;
  referenceNumber: string;
  title: string;
  address: string;
  status: string;
  priority: string;
  createdAt: Date;
  department: { name: string } | null;
  images?: Array<{ storageUrl: string }>;
}

export function CitizenOverview({
  userName,
  totalCount,
  activeCount,
  resolvedCount,
  recentComplaints,
}: {
  userName: string;
  totalCount: number;
  activeCount: number;
  resolvedCount: number;
  recentComplaints: CitizenComplaintSummary[];
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">Citizen overview</h1>
          <p className="text-sm text-ink-secondary mt-1">
            {userName} · Track submitted grievances and department updates
          </p>
        </div>

        <Link href="/citizen/submit" className={buttonVariants({ variant: 'primary', size: 'md' })}>
          <FilePlus2 className="h-4 w-4" strokeWidth={1.5} />
          <span>File new grievance</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard label="Total submitted" value={totalCount} />
        <MetricCard label="Active and open" value={activeCount} valueClassName="text-amber-800" />
        <MetricCard label="Resolved" value={resolvedCount} valueClassName="text-emerald-800" />
      </div>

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
          <EmptyState
            icon={FileText}
            title="No grievances filed yet"
            description="Report a damaged road, streetlight fault, or water leak with photo evidence and a map pin."
            actionHref="/citizen/submit"
            actionLabel="File first grievance"
            actionIcon={FilePlus2}
          />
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

                  <h3 className="text-sm font-medium text-ink leading-snug">{c.title}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1 min-w-0">
                      <MapPin className="h-3.5 w-3.5 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                      <span className="truncate max-w-[280px] sm:max-w-md">{c.address}</span>
                    </span>
                    {c.department && <span className="text-ink-muted">{c.department.name}</span>}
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

export function CitizenComplaintsView({
  total,
  complaints,
  page,
  totalPages,
  status,
  search,
}: {
  total: number;
  complaints: CitizenComplaintSummary[];
  page: number;
  totalPages: number;
  status?: ComplaintStatus;
  search?: string;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            My grievances <span className="font-mono text-base text-ink-muted tabular-nums">({total})</span>
          </h1>
          <p className="text-xs text-ink-secondary mt-1">All civic issues filed under your account</p>
        </div>

        <Link href="/citizen/submit" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
          <FilePlus2 className="h-4 w-4" strokeWidth={1.5} />
          <span>File new grievance</span>
        </Link>
      </div>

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
                <StatusSelectOptions />
              </select>

              <Button type="submit" variant="secondary" size="sm">
                <Filter className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Filter</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {complaints.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No complaints found"
          description={search || status ? 'Try clearing your search filters.' : 'You have not submitted any complaints yet.'}
        />
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
            {complaints.map((c) => (
              <div
                key={c.id}
                className="p-4 sm:p-5 hover:bg-neutral-50/80 transition-colors duration-150 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {c.images && c.images.length > 0 && (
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

                    <h3 className="text-sm font-medium text-ink leading-snug">{c.title}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
                      <span className="inline-flex items-center gap-1 min-w-0">
                        <MapPin className="h-3.5 w-3.5 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                        <span className="truncate max-w-[280px] sm:max-w-md">{c.address}</span>
                      </span>
                      {c.department && <span className="text-ink-muted">{c.department.name}</span>}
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

          <PaginationControls
            page={page}
            totalPages={totalPages}
            basePath="/citizen/complaints"
            query={{ status, search }}
          />
        </div>
      )}
    </div>
  );
}

export interface CitizenComplaintDetail {
  id: string;
  referenceNumber: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  resolutionSummary: string | null;
  resolvedAt: Date | null;
  createdAt: Date;
  category: { name: string } | null;
  department: { name: string } | null;
  assignedOfficer: { employeeId: string; user: { name: string } } | null;
  images: Array<{ id: string; storageUrl: string; fileName: string }>;
  statusHistory: StatusHistoryItem[];
}

export function CitizenComplaintDetailView({ complaint }: { complaint: CitizenComplaintDetail }) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/citizen/complaints" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          <ArrowLeft className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Back to my grievances</span>
        </Link>
        <span className="text-xs text-ink-muted font-mono tabular-nums">
          Filed {formatDate(complaint.createdAt)}
        </span>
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
          </div>

          <div className="flex items-center gap-1.5 text-xs text-ink-muted font-mono tabular-nums">
            <Calendar className="h-4 w-4" strokeWidth={1.5} />
            <span>{formatDate(complaint.createdAt)}</span>
          </div>
        </div>

        <h1 className="text-xl sm:text-2xl font-medium text-ink leading-snug">{complaint.title}</h1>

        <p className="text-sm text-ink-secondary leading-relaxed bg-neutral-50 p-4 rounded-lg border border-black/[0.06]">
          {complaint.description}
        </p>
      </Card>

      {complaint.status === 'RESOLVED' && (
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-950 font-medium text-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" strokeWidth={1.5} />
            <span>Resolution report</span>
          </div>
          {complaint.resolutionSummary && (
            <p className="text-sm text-emerald-950/90 leading-relaxed">{complaint.resolutionSummary}</p>
          )}
          {complaint.resolvedAt && (
            <p className="text-xs text-emerald-800 font-mono tabular-nums">
              Resolved on {formatDate(complaint.resolvedAt)}
            </p>
          )}

          <div className="pt-3 border-t border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-emerald-900">
              Issue still unresolved? Reopen this docket for field re-inspection.
            </span>
            <ReopenComplaintButton complaintId={complaint.id} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Progress timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTimeline
                history={complaint.statusHistory}
                currentStatus={complaint.status as ComplaintStatus}
              />
            </CardContent>
          </Card>

          {complaint.images.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Submitted photo evidence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {complaint.images.map((img) => (
                    <div key={img.id} className="rounded-lg border border-black/[0.08] overflow-hidden bg-neutral-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.storageUrl} alt={img.fileName} className="h-48 w-full object-cover" />
                      <div className="px-3 py-2 text-xs text-ink-secondary truncate bg-white border-t border-black/[0.06]">
                        {img.fileName}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Assigned unit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="space-y-1">
                <span className="text-ink-muted block">Department</span>
                <span className="font-medium text-ink flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                  <span>{complaint.department?.name || 'Pending triage'}</span>
                </span>
              </div>

              {complaint.category && (
                <div className="space-y-1 pt-3 border-t border-black/[0.06]">
                  <span className="text-ink-muted block">Category</span>
                  <span className="font-medium text-ink">{complaint.category.name}</span>
                </div>
              )}

              {complaint.assignedOfficer && (
                <div className="space-y-1 pt-3 border-t border-black/[0.06]">
                  <span className="text-ink-muted block">Assigned officer</span>
                  <span className="font-medium text-ink flex items-center gap-1.5">
                    <User className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                    <span>{complaint.assignedOfficer.user.name}</span>
                  </span>
                  <span className="text-xs text-ink-muted block font-mono">
                    {complaint.assignedOfficer.employeeId}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Incident location</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-ink-secondary leading-relaxed">{complaint.address}</p>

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
        </div>
      </div>
    </div>
  );
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  readAt: Date | null;
  createdAt: Date;
  complaint: { id: string; referenceNumber: string } | null;
}

export function NotificationsView({ notifications }: { notifications: NotificationItem[] }) {
  const unreadCount = notifications.filter((n) => !n.readAt).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">Notifications</h1>
          <p className="text-xs text-ink-secondary mt-1">Status updates and department communications</p>
        </div>

        {unreadCount > 0 && <MarkNotificationsReadButton />}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No notifications yet"
          description="Updates appear here whenever an officer advances one of your grievances."
        />
      ) : (
        <div className="rounded-xl border border-black/[0.08] bg-white divide-y divide-black/[0.06]">
          {notifications.map((n) => (
            <div key={n.id} className={`p-4 sm:p-5 ${n.readAt ? 'bg-white' : 'bg-gov-50/40'}`}>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!n.readAt && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gov-900 flex-shrink-0" aria-label="Unread" />
                    )}
                    <span className="font-medium text-sm text-ink">{n.title}</span>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">{n.message}</p>
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted font-mono tabular-nums pt-1">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{formatDate(n.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {!n.readAt && <MarkNotificationsReadButton notificationId={n.id} label="Mark read" />}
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

export function ProfileView({ user }: { user: AuthUser }) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-medium tracking-tight text-ink">Profile</h1>
        <p className="text-xs text-ink-secondary">Registered identity and contact details</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-sm">Account details</CardTitle>
            <Badge variant="default">
              {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-50 border border-black/[0.06]">
            <User className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
            <div>
              <span className="text-ink-muted block">Full name</span>
              <span className="font-medium text-ink text-sm">{user.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-50 border border-black/[0.06]">
            <Mail className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
            <div>
              <span className="text-ink-muted block">Email address</span>
              <span className="font-mono text-ink">{user.email}</span>
            </div>
          </div>

          {user.phone && (
            <div className="flex items-center gap-3 p-3.5 rounded-lg bg-neutral-50 border border-black/[0.06]">
              <Phone className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
              <div>
                <span className="text-ink-muted block">Mobile phone</span>
                <span className="font-mono text-ink">{user.phone}</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-emerald-900 bg-emerald-50/80 p-3.5 rounded-lg border border-emerald-200/80">
            <ShieldCheck className="h-4 w-4 text-emerald-700 flex-shrink-0" strokeWidth={1.5} />
            <span>Account verified for municipal grievance submission.</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
