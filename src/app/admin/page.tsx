// Next.js Server Component (/admin): aggregates system-wide KPIs, resolution averages, and recent audit logs.
import { prisma } from '@/lib/db/prisma';
import { AdminOverview } from '@/components/views/AdminViews';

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
  let resolvedComplaints: Array<{ createdAt: Date; resolvedAt: Date | null }> = [];
  let recentAuditLogs: any[] = [];

  try {
    [
      totalCount,
      openQueueCount,
      inProgressCount,
      resolvedCount,
      highFraudRiskCount,
      duplicateCount,
      deptStats,
      catStats,
      resolvedComplaints,
      recentAuditLogs,
    ] = await Promise.all([
      prisma.complaint.count(),
      prisma.complaint.count({
        where: { status: { in: ['SUBMITTED', 'UNDER_REVIEW', 'ASSIGNED', 'AWAITING_CITIZEN_RESPONSE', 'REOPENED'] } },
      }),
      prisma.complaint.count({ where: { status: 'IN_PROGRESS' } }),
      prisma.complaint.count({ where: { status: 'RESOLVED' } }),
      prisma.complaint.count({ where: { fraudRiskLevel: 'HIGH' } }),
      prisma.complaint.count({ where: { duplicateScore: { gte: 0.6 } } }),
      prisma.department.findMany({
        include: { _count: { select: { complaints: true, officers: true } } },
        orderBy: { name: 'asc' },
      }),
      prisma.complaintCategory.findMany({
        include: { _count: { select: { complaints: true } } },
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
    <AdminOverview
      totalCount={totalCount}
      openQueueCount={openQueueCount}
      inProgressCount={inProgressCount}
      resolvedCount={resolvedCount}
      avgResolutionHours={avgResolutionHours}
      duplicateCount={duplicateCount}
      highFraudRiskCount={highFraudRiskCount}
      deptStats={deptStats}
      catStats={catStats}
      recentAuditLogs={recentAuditLogs}
    />
  );
}
