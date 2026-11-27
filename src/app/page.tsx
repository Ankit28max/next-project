import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { DocketStamp, StatusBadge } from '@/components/ui/badge';
import { prisma } from '@/lib/db/prisma';
import { ComplaintStatus } from '@/types';
import {
  ArrowRight,
  CopyCheck,
  FileSearch,
  MapPin,
  Route,
  ShieldAlert,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

interface FeaturedCase {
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

const FALLBACK_FEATURED_CASE: FeaturedCase = {
  referenceNumber: 'GRV-2026-10045',
  title: 'Main water supply pipeline burst near Sector 4 market',
  address: 'Main Market Road, Sector 4, Civic Zone North',
  status: 'IN_PROGRESS',
  departmentName: 'Water Supply & Drainage Board',
  categoryName: 'Water Supply & Leakage',
  latitude: 28.6139,
  longitude: 77.209,
  duplicateScore: 0.88,
  relatedCount: 1,
};

export default async function HomePage() {
  let totalCount: number | null = null;
  let resolvedCount: number | null = null;
  let deptCount: number | null = null;
  let duplicateFlaggedCount: number | null = null;
  let dbError: string | null = null;
  let featuredCase: FeaturedCase = FALLBACK_FEATURED_CASE;

  try {
    const [total, resolved, depts, dupFlagged, latest] = await Promise.all([
      prisma.complaint.count(),
      prisma.complaint.count({ where: { status: 'RESOLVED' } }),
      prisma.department.count(),
      prisma.complaint.count({ where: { duplicateScore: { gte: 0.6 } } }),
      prisma.complaint.findFirst({
        where: {
          fraudRiskLevel: { not: 'HIGH' },
        },
        select: {
          referenceNumber: true,
          title: true,
          address: true,
          status: true,
          latitude: true,
          longitude: true,
          duplicateScore: true,
          department: { select: { name: true } },
          category: { select: { name: true } },
          _count: { select: { matchesAsSource: true, matchesAsTarget: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    totalCount = total;
    resolvedCount = resolved;
    deptCount = depts;
    duplicateFlaggedCount = dupFlagged;

    if (latest) {
      featuredCase = {
        referenceNumber: latest.referenceNumber,
        title: latest.title,
        address: latest.address,
        status: latest.status as ComplaintStatus,
        departmentName: latest.department?.name || 'Pending department routing',
        categoryName: latest.category?.name || 'Civic infrastructure',
        latitude: latest.latitude,
        longitude: latest.longitude,
        duplicateScore: latest.duplicateScore,
        relatedCount: latest._count.matchesAsSource + latest._count.matchesAsTarget,
      };
    }
  } catch (err: unknown) {
    dbError = err instanceof Error ? err.message : 'Database connection error';
    console.warn('Landing page database query error:', dbError);
  }

  const isDev = process.env.NODE_ENV === 'development';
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
      {/* Dev-only DB notice */}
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

      {/* Asymmetric Split Hero */}
      <section className="w-full border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Editorial Headline, Actions & Inline Reference Tracker */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.025em] leading-[1.06] text-ink max-w-2xl">
                Report street, water, and utility faults directly to the municipal desk
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[36rem]">
                Attach photo evidence and drop a map pin. JanSetu routes each docket to the responsible department, links nearby duplicate reports, and surfaces anomalies for officer verification.
              </p>

              {/* One primary action + one quiet secondary action */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/citizen/submit"
                  className={buttonVariants({ variant: 'primary', size: 'lg' })}
                >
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

              {/* Public Reference Tracker */}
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
                      className={buttonVariants({ variant: 'secondary', size: 'md', className: 'bg-paper-raised hover:bg-black/[0.08] border border-black/[0.08]' })}
                    >
                      Track
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column: Live Municipal Triage Dossier Preview (Product Moment) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-black/[0.1] bg-paper-card shadow-float p-5 space-y-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-black/[0.07]">
                  <DocketStamp
                    referenceNumber={featuredCase.referenceNumber}
                    status={featuredCase.status}
                  />
                  <StatusBadge status={featuredCase.status} />
                </div>

                <div className="space-y-1.5">
                  <p className="text-base font-medium text-ink leading-snug">
                    {featuredCase.title}
                  </p>
                  <div className="flex items-start gap-1.5 text-xs text-ink-secondary">
                    <MapPin className="h-4 w-4 text-ink-muted flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{featuredCase.address}</span>
                  </div>
                </div>

                {/* Inner Triage Ledger with Nested Radii (16px outer - 20px pad -> 8px inner) */}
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

      {/* Live Registry Metrics Strip — Clean Numbers Only */}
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

      {/* Verification Pipeline — Asymmetric 2-Column Editorial List */}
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
                <h2 className="text-lg font-medium text-ink">
                  Evaluation accounts for all three roles
                </h2>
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
