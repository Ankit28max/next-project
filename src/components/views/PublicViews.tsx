import React from 'react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, PriorityBadge, StatusBadge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import type { ComplaintStatus, Priority } from '@/types';
import {
  ArrowRight,
  Brain,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  CopyCheck,
  Eye,
  FileSearch,
  Lock,
  MapPin,
  Route,
  Scale,
  Shield,
  ShieldAlert,
  Tag,
  UserCheck,
} from 'lucide-react';

export interface FeaturedCase {
  referenceNumber: string;
  title: string;
  address: string;
  status: ComplaintStatus;
  departmentName: string;
  categoryName: string;
  latitude: number | null;
  longitude: number | null;
  duplicateScore: number | null;
  relatedCount: number;
}

export interface HomeViewProps {
  totalCount: number | null;
  resolvedCount: number | null;
  deptCount: number | null;
  duplicateFlaggedCount: number | null;
  featuredCase: FeaturedCase;
  dbError: string | null;
  isDev: boolean;
}

export function HomeView({
  totalCount,
  resolvedCount,
  deptCount,
  duplicateFlaggedCount,
  featuredCase,
  dbError,
  isDev,
}: HomeViewProps) {
  const formatStat = (val: number | null) => (val === null ? '—' : val.toLocaleString('en-US'));

  const pipelineSteps = [
    {
      index: '01',
      icon: Route,
      title: 'Category classification and workload routing',
      description:
        'Evaluates the report description and attached evidence against the municipal taxonomy (Roads, Water, Electricity, Sanitation, Drainage), assigns priority, and routes the docket to the department officer with the fewest open cases.',
      meta: 'Taxonomy rules + workload balancing',
    },
    {
      index: '02',
      icon: CopyCheck,
      title: 'Multi-signal duplicate clustering',
      description:
        'Compares incoming reports against nearby active cases within a 2 km Haversine radius using text token overlap, category agreement, image hashes, and temporal decay. Linked reports stay preserved for coordinated dispatch.',
      meta: 'Geo + text + image + 60-day window',
    },
    {
      index: '03',
      icon: ShieldAlert,
      title: 'Advisory risk scoring for field verification',
      description:
        'Flags reused evidence photos across accounts, spam patterns, category mismatches, and rapid submission bursts on a 0–100 advisory scale. Officers always review evidence directly—no report is rejected automatically.',
      meta: 'Human-in-the-loop officer review',
    },
  ];

  return (
    <div className="flex-1 bg-paper text-ink">
      {dbError && isDev && (
        <div className="w-full border-b border-amber-300/70 bg-amber-50/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-amber-950">
            <div className="flex items-center gap-2 font-medium">
              <ShieldAlert className="h-4 w-4 text-amber-700 flex-shrink-0" strokeWidth={1.5} />
              <span>Local PostgreSQL is unreachable — showing sample preview data.</span>
            </div>
            <code className="font-mono text-[11px] bg-white/80 border border-amber-200 px-2 py-1 rounded">
              npx prisma db push &amp;&amp; npm run prisma:seed
            </code>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="w-full border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.025em] leading-[1.06] text-ink max-w-2xl">
                Report street, water, and utility faults directly to the municipal desk
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[36rem]">
                Attach photo evidence and drop a map pin. JanSetu routes each docket to the responsible department, links nearby duplicate reports, and surfaces anomalies for officer verification.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/citizen/submit" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
                  <span>File a grievance</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: 'outline',
                    size: 'lg',
                    className: 'bg-paper-card border-black/15 text-ink hover:bg-paper-raised',
                  })}
                >
                  Sign in to portal
                </Link>
              </div>

              <div className="pt-6 border-t border-black/[0.08] max-w-lg">
                <form action="/track" method="GET" className="space-y-2">
                  <label htmlFor="hero-track-ref" className="block text-xs font-medium text-ink-secondary">
                    Check an existing docket
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <FileSearch
                        className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        strokeWidth={1.5}
                      />
                      <input
                        id="hero-track-ref"
                        type="text"
                        name="ref"
                        placeholder="GRV-2026-10045"
                        aria-label="Case reference number"
                        className="h-10 w-full rounded-lg border border-black/15 bg-paper-card pl-9 pr-3 text-sm font-mono text-ink placeholder:text-ink-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-700/30 focus-visible:border-gov-700 transition-colors duration-150"
                      />
                    </div>
                    <button
                      type="submit"
                      className={buttonVariants({
                        variant: 'secondary',
                        size: 'md',
                        className: 'bg-paper-raised hover:bg-black/[0.08] border border-black/[0.08]',
                      })}
                    >
                      Track
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Live Municipal Triage Dossier Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-black/[0.1] bg-paper-card shadow-float p-5 space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-black/[0.07]">
                  <DocketStamp referenceNumber={featuredCase.referenceNumber} status={featuredCase.status} />
                  <StatusBadge status={featuredCase.status} />
                </div>

                <div className="space-y-1.5">
                  <p className="text-base font-medium text-ink leading-snug">{featuredCase.title}</p>
                  <div className="flex items-start gap-1.5 text-xs text-ink-secondary">
                    <MapPin className="h-4 w-4 text-ink-muted flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{featuredCase.address}</span>
                  </div>
                </div>

                <dl className="rounded-lg border border-black/[0.07] bg-paper/70 divide-y divide-black/[0.06] text-xs">
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-muted">Assigned department</dt>
                    <dd className="font-medium text-ink text-right">{featuredCase.departmentName}</dd>
                  </div>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-muted">Civic category</dt>
                    <dd className="text-ink text-right">{featuredCase.categoryName}</dd>
                  </div>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-muted">Coordinates</dt>
                    <dd className="font-mono tabular-nums text-ink text-right">
                      {featuredCase.latitude != null && featuredCase.longitude != null
                        ? `${featuredCase.latitude.toFixed(4)}, ${featuredCase.longitude.toFixed(4)}`
                        : 'Pending pin'}
                    </dd>
                  </div>
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-muted">Duplicate signal</dt>
                    <dd className="font-mono tabular-nums text-ink text-right">
                      {featuredCase.duplicateScore != null && featuredCase.duplicateScore > 0
                        ? `${Math.round(featuredCase.duplicateScore * 100)}% match · ${featuredCase.relatedCount} linked`
                        : 'Unique incident'}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-ink-muted">
                    {dbError ? 'Sample docket preview' : 'Latest public docket'}
                  </span>
                  <Link
                    href={`/track?ref=${encodeURIComponent(featuredCase.referenceNumber)}`}
                    className="font-medium text-gov-900 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Inspect public status</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Registry Metrics Strip */}
      <section className="w-full border-b border-black/[0.08] bg-paper-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black/[0.08]">
            <div className="py-6 pr-4 md:px-6 md:first:pl-0 space-y-1">
              <p className="text-xs text-ink-muted">Total registered dockets</p>
              <p className="text-3xl font-medium tabular-nums text-ink leading-none pt-1">
                {formatStat(totalCount)}
              </p>
            </div>
            <div className="py-6 pl-4 md:px-6 space-y-1">
              <p className="text-xs text-ink-muted">Resolved cases</p>
              <p className="text-3xl font-medium tabular-nums text-emerald-800 leading-none pt-1">
                {formatStat(resolvedCount)}
              </p>
            </div>
            <div className="py-6 pr-4 md:px-6 space-y-1">
              <p className="text-xs text-ink-muted">Active municipal departments</p>
              <p className="text-3xl font-medium tabular-nums text-ink leading-none pt-1">
                {formatStat(deptCount)}
              </p>
            </div>
            <div className="py-6 pl-4 md:px-6 md:last:pr-0 space-y-1">
              <p className="text-xs text-ink-muted">Duplicate-flagged reports</p>
              <p className="text-3xl font-medium tabular-nums text-ink leading-none pt-1">
                {formatStat(duplicateFlaggedCount)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Pipeline */}
      <section className="w-full py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] leading-tight text-ink">
                How every report moves from intake to resolution
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Each submission runs through deterministic taxonomy rules, spatial duplicate scoring, and advisory anomaly checks before landing in a department officer&apos;s queue.
              </p>
              <div className="pt-1">
                <Link
                  href="/how-it-works"
                  className="text-sm font-medium text-gov-900 hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Read the scoring methodology</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {pipelineSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.index}
                    className="py-6 first:pt-4 last:pb-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                  >
                    <div className="sm:col-span-2 flex items-center gap-2.5 text-ink-muted">
                      <span className="font-mono text-xs tabular-nums">{item.index}</span>
                      <Icon className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                    </div>
                    <div className="sm:col-span-10 space-y-2">
                      <h3 className="text-base font-medium text-ink">{item.title}</h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">{item.description}</p>
                      <p className="font-mono text-xs text-ink-muted pt-0.5">{item.meta}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Evaluation Demo Accounts Band */}
      <section className="w-full pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-black/[0.09] bg-paper-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <h2 className="text-lg font-medium text-ink">Evaluation accounts for all three roles</h2>
                <p className="text-sm text-ink-secondary">
                  The database includes seeded citizen reports, a linked duplicate water-leak cluster, and an advisory risk test case.
                </p>
              </div>
              <Link
                href="/login"
                className={buttonVariants({ variant: 'primary', size: 'md', className: 'self-start md:self-auto' })}
              >
                <span>Open sign-in portal</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-black/[0.07]">
              <div className="rounded-lg border border-black/[0.07] bg-paper/70 p-4 space-y-1">
                <p className="text-xs font-medium text-ink">Citizen</p>
                <p className="font-mono text-xs text-ink-secondary">citizen@grievance.gov.in</p>
                <p className="font-mono text-xs text-ink-muted">Citizen@123</p>
              </div>
              <div className="rounded-lg border border-black/[0.07] bg-paper/70 p-4 space-y-1">
                <p className="text-xs font-medium text-ink">Department officer (PWD)</p>
                <p className="font-mono text-xs text-ink-secondary">officer.pwd@grievance.gov.in</p>
                <p className="font-mono text-xs text-ink-muted">Officer@123</p>
              </div>
              <div className="rounded-lg border border-black/[0.07] bg-paper/70 p-4 space-y-1">
                <p className="text-xs font-medium text-ink">Administrator</p>
                <p className="font-mono text-xs text-ink-secondary">admin@grievance.gov.in</p>
                <p className="font-mono text-xs text-ink-muted">Admin@123</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export interface PublicTrackComplaint {
  referenceNumber: string;
  title: string;
  status: ComplaintStatus;
  priority: Priority;
  address: string;
  resolutionSummary: string | null;
  resolvedAt: Date | null;
  createdAt: Date;
  category: { name: string } | null;
  department: { name: string; code: string } | null;
  statusHistory: Array<{
    id: string;
    newStatus: ComplaintStatus;
    remarks: string | null;
    createdAt: Date;
  }>;
}

export function PublicTrackView({
  rawQuery,
  complaint,
  queryError,
}: {
  rawQuery: string;
  complaint: PublicTrackComplaint | null;
  queryError: string | null;
}) {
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

export function AboutView() {
  return (
    <div className="flex-1 bg-paper text-ink py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-ink-muted">System architecture</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-tight text-ink">
            About the JanSetu municipal grievance registry
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Built to reduce misrouting delays, duplicate field dispatches, and spam submissions in municipal civic governance through transparent, inspectable triage pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-black/[0.08] bg-paper-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-ink font-medium text-base">
              <Scale className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
              <h2>The civic governance challenge</h2>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Municipal portals receive hundreds of civic complaints each week. Traditional queues stall on three recurring bottlenecks:
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary list-disc list-inside leading-relaxed">
              <li>Manual rerouting when citizens pick an incorrect department.</li>
              <li>Duplicate fatigue when many residents report the same pothole or pipeline burst.</li>
              <li>Spam, reused stock images, and test submissions draining field capacity.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-black/[0.08] bg-paper-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-ink font-medium text-base">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" strokeWidth={1.5} />
              <h2>Architectural approach</h2>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              JanSetu processes every incoming docket through three inspectable stages:
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary list-disc list-inside leading-relaxed">
              <li>
                <strong className="font-medium text-ink">Taxonomy classification:</strong> Maps descriptions and evidence to civic categories, priority levels, and departments.
              </li>
              <li>
                <strong className="font-medium text-ink">Multi-signal duplicate clustering:</strong> Combines Haversine proximity, token overlap, category agreement, and image hashes.
              </li>
              <li>
                <strong className="font-medium text-ink">Advisory risk scoring:</strong> Surfaces anomaly indicators for officer verification without automated citizen penalties.
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-paper-card p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-medium text-ink flex items-center gap-2">
            <Shield className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <span>Ethics, privacy, and design safeguards</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-ink-secondary">
            <div className="space-y-2">
              <h3 className="font-medium text-ink flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Zero facial biometrics</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Analysis focuses solely on civic infrastructure objects (roads, pipes, lights, sanitation). No facial recognition or demographic inference is performed.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-ink flex items-center gap-2 text-sm">
                <Brain className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Human-in-the-loop review</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Fraud risk scores and duplicate correlations are strictly advisory. No complaint is ever deleted or rejected automatically by the pipeline.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-ink flex items-center gap-2 text-sm">
                <Lock className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span>Role-scoped access</span>
              </h3>
              <p className="text-xs leading-relaxed">
                Citizens view only their own filings and public progress updates. Internal officer notes and fraud telemetry remain restricted to authorized staff.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-black/[0.08] bg-paper-raised/60 p-6 text-xs text-ink-secondary space-y-2">
          <p className="font-medium text-ink">Technical overview</p>
          <p>
            <strong className="font-medium text-ink">System:</strong> Smart Grievance Redressal &amp; Fake Complaint Detection System (JanSetu)
          </p>
          <p>
            <strong className="font-medium text-ink">Stack:</strong> Next.js App Router (TypeScript), Prisma ORM, PostgreSQL, Tailwind CSS, Leaflet &amp; OpenStreetMap
          </p>
          <p>
            <strong className="font-medium text-ink">AI providers:</strong> Zero-cost deterministic academic classifier &amp; optional Google Gemini provider
          </p>
        </div>
      </div>
    </div>
  );
}

export function HowItWorksView() {
  const steps = [
    {
      step: '01',
      title: 'Citizen submission and evidence capture',
      desc: 'Citizens enter complaint details, upload photo evidence (verified by file signature and size), and place a pin on the Leaflet OpenStreetMap map or capture GPS coordinates.',
      icon: Camera,
    },
    {
      step: '02',
      title: 'Category classification and priority analysis',
      desc: 'The classifier evaluates domain markers to predict the civic category (Roads, Water, Electricity, Sanitation, Drainage), compute confidence, and determine initial priority.',
      icon: Route,
    },
    {
      step: '03',
      title: 'Multi-signal duplicate detection',
      desc: 'Queries nearby active complaints within a 2 km Haversine radius, comparing description token overlap, category agreement, and SHA-256 photo hashes to compute a combined duplicate score.',
      icon: CopyCheck,
    },
    {
      step: '04',
      title: 'Advisory risk scoring',
      desc: 'Checks five anomaly vectors: reused evidence photos across accounts, keyboard-smash spam patterns, brief descriptions, category mismatches, and rapid submission bursts on a 0–100 scale.',
      icon: ShieldAlert,
    },
    {
      step: '05',
      title: 'Department routing and workload balancing',
      desc: 'Routes each docket to the responsible municipal department (PWD, Water, Health, Electricity) and assigns it to the active officer carrying the fewest open cases.',
      icon: UserCheck,
    },
    {
      step: '06',
      title: 'Officer review and public redressal',
      desc: 'Department officers inspect evidence and linked duplicates, advance the status through field progress to resolution, and publish public resolution remarks to the citizen timeline.',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="flex-1 bg-paper text-ink py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-ink-muted">Verification pipeline</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-tight text-ink">
            How the JanSetu redressal pipeline works
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Every grievance moves through six transparent stages from citizen filing to municipal field resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-xl border border-black/[0.08] bg-paper-card p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-ink-muted">Step {item.step}</span>
                  <Icon className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                </div>
                <h2 className="text-base font-medium text-ink">{item.title}</h2>
                <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-black/[0.09] bg-paper-card p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-medium text-ink flex items-center gap-2">
            <CopyCheck className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
            <span>Duplicate detection scoring formula</span>
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Rather than relying on a single signal, JanSetu computes a weighted multi-signal similarity score scaled by temporal proximity:
          </p>
          <div className="p-4 bg-paper rounded-lg border border-black/[0.08] font-mono text-xs text-ink overflow-x-auto tabular-nums">
            Combined Score = ((0.35 × TextSim) + (0.35 × GeoSim) + (0.15 × CategoryMatch) + (0.15 × ImageSim)) × TemporalDecayFactor
          </div>
          <p className="text-xs text-ink-secondary leading-relaxed">
            <strong className="font-medium text-ink">GeoSim</strong> uses the Haversine great-circle distance over WGS84 coordinates (within 2 km), and <strong className="font-medium text-ink">TemporalDecayFactor</strong> tapers similarity linearly over a 60-day window.
          </p>
        </div>
      </div>
    </div>
  );
}
