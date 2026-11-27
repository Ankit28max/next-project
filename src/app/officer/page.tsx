import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, FraudRiskBadge, PriorityBadge } from '@/components/ui/badge';
import { ComplaintStatus, FraudRiskLevel, Priority } from '@/types';
import { ArrowRight, Briefcase } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function OfficerDashboard() {
  const user = await getSessionUser();
  if (!user) return null;

  const departmentId = user.officerProfile?.departmentId;
  const departmentName =
    user.officerProfile?.department?.name ||
    (user.role === 'ADMIN' ? 'All municipal departments' : 'Unassigned department');

  // Fail closed for officers without a department assignment
  if (user.role === 'OFFICER' && !departmentId) {
    return (
      <Card className="p-8 text-center space-y-2">
        <h1 className="text-lg font-medium text-ink">No department assigned</h1>
        <p className="text-sm text-ink-secondary">
          Your officer profile is not linked to a municipal department. Contact an administrator to activate your queue.
        </p>
      </Card>
    );
  }

  const whereDept = departmentId ? { departmentId } : {};

  let pendingReview = 0;
  let inProgress = 0;
  let highFraudRiskCount = 0;
  let duplicatesCount = 0;
  let urgentComplaints: any[] = [];
  let suspiciousComplaints: any[] = [];

  try {
    const results = await Promise.all([
      prisma.complaint.count({
        where: {
          ...whereDept,
          status: {
            in: ['SUBMITTED', 'UNDER_REVIEW', 'ASSIGNED', 'AWAITING_CITIZEN_RESPONSE', 'REOPENED'],
          },
        },
      }),
      prisma.complaint.count({ where: { ...whereDept, status: 'IN_PROGRESS' } }),
      prisma.complaint.count({ where: { ...whereDept, fraudRiskLevel: 'HIGH' } }),
      prisma.complaint.count({
        where: { ...whereDept, duplicateScore: { gte: 0.6 } },
      }),
      prisma.complaint.findMany({
        where: {
          ...whereDept,
          priority: { in: ['HIGH', 'URGENT'] },
          status: { notIn: ['RESOLVED', 'REJECTED'] },
        },
        include: {
          category: { select: { name: true } },
          citizen: { select: { name: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 4,
      }),
      prisma.complaint.findMany({
        where: {
          ...whereDept,
          fraudRiskLevel: { in: ['HIGH', 'MEDIUM'] },
          status: { notIn: ['RESOLVED', 'REJECTED'] },
        },
        include: {
          category: { select: { name: true } },
          citizen: { select: { name: true } },
        },
        orderBy: { fraudRiskScore: 'desc' },
        take: 3,
      }),
    ]);
    pendingReview = results[0];
    inProgress = results[1];
    highFraudRiskCount = results[2];
    duplicatesCount = results[3];
    urgentComplaints = results[4];
    suspiciousComplaints = results[5];
  } catch (err: unknown) {
    console.warn('Officer dashboard DB query error:', err instanceof Error ? err.message : err);
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted font-mono">
            <span>{user.officerProfile?.employeeId || 'ADMIN'}</span>
            <span>·</span>
            <span>{user.name}</span>
          </div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            {departmentName}
          </h1>
          <p className="text-sm text-ink-secondary">
            Active redressal and field verification queue
          </p>
        </div>

        <Link
          href="/officer/complaints"
          className={buttonVariants({ variant: 'primary', size: 'md' })}
        >
          <Briefcase className="h-4 w-4" strokeWidth={1.5} />
          <span>Open queue</span>
        </Link>
      </div>

      {/* Compact Metrics Grid — Numbers Only */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5">
          <p className="text-xs text-ink-muted">Pending review</p>
          <p className="text-3xl font-medium tabular-nums text-amber-800 mt-2 leading-none">
            {pendingReview}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs text-ink-muted">In progress</p>
          <p className="text-3xl font-medium tabular-nums text-gov-900 mt-2 leading-none">
            {inProgress}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs text-ink-muted">Duplicate-flagged</p>
          <p className="text-3xl font-medium tabular-nums text-ink mt-2 leading-none">
            {duplicatesCount}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-xs text-ink-muted">High risk flags</p>
          <p className="text-3xl font-medium tabular-nums text-red-700 mt-2 leading-none">
            {highFraudRiskCount}
          </p>
        </Card>
      </div>

      {/* Two Column Layout: High Priority & Advisory Risk Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Triage Queue */}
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
                <div
                  key={c.id}
                  className="p-4 space-y-2 hover:bg-neutral-50/80 transition-colors duration-150"
                >
                  <div className="flex items-center justify-between gap-2">
                    <DocketStamp
                      referenceNumber={c.referenceNumber}
                      status={c.status as ComplaintStatus}
                    />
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

        {/* Advisory Risk Review Queue */}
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
                <div
                  key={c.id}
                  className="p-4 space-y-2 hover:bg-neutral-50/80 transition-colors duration-150"
                >
                  <div className="flex items-center justify-between gap-2">
                    <DocketStamp
                      referenceNumber={c.referenceNumber}
                      status={c.status as ComplaintStatus}
                    />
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
