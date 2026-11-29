// Next.js Server Component (/): fetches live registry counts and latest public docket on the server, then renders HomeView.
import { prisma } from '@/lib/db/prisma';
import { HomeView, type FeaturedCase } from '@/components/views/PublicViews';
import type { ComplaintStatus } from '@/types';

export const dynamic = 'force-dynamic';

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
        where: { fraudRiskLevel: { not: 'HIGH' } },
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

  return (
    <HomeView
      totalCount={totalCount}
      resolvedCount={resolvedCount}
      deptCount={deptCount}
      duplicateFlaggedCount={duplicateFlaggedCount}
      featuredCase={featuredCase}
      dbError={dbError}
      isDev={process.env.NODE_ENV === 'development'}
    />
  );
}
