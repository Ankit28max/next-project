import React from 'react';
import nextDynamic from 'next/dynamic';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, FraudRiskBadge, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { StatusTimeline } from '@/components/complaints/StatusTimeline';
import { DuplicateMatchCard, DuplicateMatchItem } from '@/components/complaints/DuplicateMatchCard';
import { FraudRiskMeter } from '@/components/complaints/FraudRiskMeter';
import { OfficerActionConsole } from '@/components/complaints/OfficerActionConsole';
import { formatDate } from '@/lib/utils';
import { ComplaintStatus, FraudRiskLevel, Priority } from '@/types';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Route,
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

export default async function OfficerComplaintReviewPage({ params }: Props) {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: {
      citizen: { select: { id: true, name: true, email: true, phone: true } },
      category: { select: { name: true } },
      department: { select: { name: true } },
      assignedOfficer: {
        select: {
          employeeId: true,
          user: { select: { name: true } },
        },
      },
      images: {
        select: { id: true, storageUrl: true, fileName: true, fileSize: true },
      },
      statusHistory: {
        include: {
          actor: { select: { name: true, role: true } },
        },
        orderBy: { createdAt: 'asc' },
      },
      analyses: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
      matchesAsSource: {
        include: {
          matchedComplaint: {
            select: {
              id: true,
              referenceNumber: true,
              title: true,
              status: true,
              createdAt: true,
            },
          },
        },
        orderBy: { combinedScore: 'desc' },
      },
      matchesAsTarget: {
        include: {
          complaint: {
            select: {
              id: true,
              referenceNumber: true,
              title: true,
              status: true,
              createdAt: true,
            },
          },
        },
        orderBy: { combinedScore: 'desc' },
      },
    },
  });

  if (!complaint) notFound();

  // Fail-closed scoping check for officers
  if (
    user.role === 'OFFICER' &&
    (!user.officerProfile?.departmentId ||
      complaint.departmentId !== user.officerProfile.departmentId)
  ) {
    redirect('/officer');
  }

  const analysis = complaint.analyses[0] || null;
  const analysisRaw = (analysis?.rawResult as any) || null;
  const flagReasons: string[] = analysisRaw?.fraudAssessment?.flagReasons || [];
  const recommendedAction: string | null = analysisRaw?.fraudAssessment?.recommendedAction || null;

  // Combine both outgoing (matchesAsSource) and incoming (matchesAsTarget) duplicate links
  const matchMap = new Map<string, DuplicateMatchItem>();
  for (const m of complaint.matchesAsSource) {
    matchMap.set(m.matchedComplaintId, {
      matchedComplaintId: m.matchedComplaintId,
      referenceNumber: m.matchedComplaint.referenceNumber,
      title: m.matchedComplaint.title,
      combinedScore: m.combinedScore,
      textSimilarity: m.textSimilarity,
      imageSimilarity: m.imageSimilarity,
      geographicDistanceKm: m.geographicDistance,
      matchReason: m.matchReason,
      createdAt: m.matchedComplaint.createdAt.toISOString(),
    });
  }
  for (const m of complaint.matchesAsTarget) {
    const existing = matchMap.get(m.complaintId);
    if (!existing || m.combinedScore > existing.combinedScore) {
      matchMap.set(m.complaintId, {
        matchedComplaintId: m.complaintId,
        referenceNumber: m.complaint.referenceNumber,
        title: m.complaint.title,
        combinedScore: m.combinedScore,
        textSimilarity: m.textSimilarity,
        imageSimilarity: m.imageSimilarity,
        geographicDistanceKm: m.geographicDistance,
        matchReason: m.matchReason,
        createdAt: m.complaint.createdAt.toISOString(),
      });
    }
  }
  const formattedMatches = Array.from(matchMap.values()).sort(
    (a, b) => b.combinedScore - a.combinedScore
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Navigation Bar */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/officer/complaints"
          className={buttonVariants({ variant: 'ghost', size: 'sm' })}
        >
          <ArrowLeft className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Back to queue</span>
        </Link>
        <span className="text-xs font-mono text-ink-muted">
          Case ID: {complaint.id}
        </span>
      </div>

      {/* Primary Case Header */}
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

        <h1 className="text-xl sm:text-2xl font-medium text-ink leading-snug">
          {complaint.title}
        </h1>

        <p className="text-sm text-ink-secondary leading-relaxed bg-neutral-50 p-4 rounded-lg border border-black/[0.06]">
          {complaint.description}
        </p>

        {/* Citizen Information Strip */}
        <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <strong className="font-medium text-ink">{complaint.citizen.name}</strong>
          </span>
          <span className="font-mono text-ink-muted">{complaint.citizen.email}</span>
          {complaint.citizen.phone && (
            <span className="font-mono text-ink-muted">{complaint.citizen.phone}</span>
          )}
        </div>
      </Card>

      {/* Main 2-Column Work Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Classification Panel */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Route className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span>Classification and routing summary</span>
                </CardTitle>
                <span className="text-xs font-mono text-ink-muted">
                  {analysis?.modelProvider || 'Deterministic classifier'}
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
                    {complaint.aiConfidence != null
                      ? `${Math.round(complaint.aiConfidence * 100)}%`
                      : '—'}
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

          {/* Advisory Risk Panel */}
          <FraudRiskMeter
            score={complaint.fraudRiskScore}
            level={complaint.fraudRiskLevel as FraudRiskLevel}
            reasons={flagReasons}
            recommendedAction={recommendedAction}
            showOfficerControls={true}
          />

          {/* Duplicate Detection Panel */}
          <DuplicateMatchCard
            matches={formattedMatches}
            basePath="/officer/complaints"
          />

          {/* Location & Map */}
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

          {/* Evidence Photos */}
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
                    <div
                      key={img.id}
                      className="rounded-lg border border-black/[0.08] overflow-hidden bg-neutral-50"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.storageUrl}
                        alt={img.fileName}
                        className="h-56 w-full object-cover"
                      />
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

          {/* Complete Status & Internal Audit History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Audit timeline and remarks</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTimeline
                history={complaint.statusHistory as any}
                currentStatus={complaint.status as ComplaintStatus}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column (1 Col) */}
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
                <span className="font-medium text-ink">
                  {complaint.department?.name || 'Unassigned'}
                </span>
              </div>

              {complaint.assignedOfficer && (
                <div className="pt-3 border-t border-black/[0.06]">
                  <span className="text-ink-muted block">Assigned officer</span>
                  <span className="font-medium text-ink">
                    {complaint.assignedOfficer.user.name}
                  </span>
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
