import React from 'react';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { StatusTimeline } from '@/components/complaints/StatusTimeline';
import { ReopenComplaintButton } from '@/components/complaints/ReopenComplaintButton';
import { formatDate } from '@/lib/utils';
import { ComplaintStatus, Priority } from '@/types';
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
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

interface Props {
  params: { id: string };
}

export const dynamic = 'force-dynamic';

export default async function ComplaintDetailPage({ params }: Props) {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: {
      category: { select: { name: true } },
      department: { select: { name: true } },
      assignedOfficer: {
        select: {
          employeeId: true,
          user: { select: { name: true } },
        },
      },
      images: {
        select: { id: true, storageUrl: true, fileName: true },
      },
      statusHistory: {
        where: { isInternal: false },
        include: {
          actor: { select: { name: true, role: true } },
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!complaint) notFound();

  if (user.role === 'CITIZEN' && complaint.citizenId !== user.id) {
    redirect('/citizen');
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button & Meta */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/citizen/complaints"
          className={buttonVariants({ variant: 'ghost', size: 'sm' })}
        >
          <ArrowLeft className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Back to my grievances</span>
        </Link>
        <span className="text-xs text-ink-muted font-mono tabular-nums">
          Filed {formatDate(complaint.createdAt)}
        </span>
      </div>

      {/* Main Header Card */}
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

        <h1 className="text-xl sm:text-2xl font-medium text-ink leading-snug">
          {complaint.title}
        </h1>

        <p className="text-sm text-ink-secondary leading-relaxed bg-neutral-50 p-4 rounded-lg border border-black/[0.06]">
          {complaint.description}
        </p>
      </Card>

      {/* Resolution Summary (If Resolved) */}
      {complaint.status === 'RESOLVED' && (
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-950 font-medium text-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" strokeWidth={1.5} />
            <span>Resolution report</span>
          </div>
          {complaint.resolutionSummary && (
            <p className="text-sm text-emerald-950/90 leading-relaxed">
              {complaint.resolutionSummary}
            </p>
          )}
          {complaint.resolvedAt && (
            <p className="text-xs text-emerald-800 font-mono tabular-nums">
              Resolved on {formatDate(complaint.resolvedAt)}
            </p>
          )}

          {/* Working Client Reopen Action */}
          <div className="pt-3 border-t border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-emerald-900">
              Issue still unresolved? Reopen this docket for field re-inspection.
            </span>
            <ReopenComplaintButton complaintId={complaint.id} />
          </div>
        </div>
      )}

      {/* Grid: Left Column (Status Timeline & Photos) & Right Column (Meta & Map) */}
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
                history={complaint.statusHistory as any}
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
                    <div
                      key={img.id}
                      className="rounded-lg border border-black/[0.08] overflow-hidden bg-neutral-50"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.storageUrl}
                        alt={img.fileName}
                        className="h-48 w-full object-cover"
                      />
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

        {/* Right Metadata Column */}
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
              <p className="text-xs text-ink-secondary leading-relaxed">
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
        </div>
      </div>
    </div>
  );
}
