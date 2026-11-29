// Next.js Server Component (/citizen): loads citizen grievance summary metrics and recent filings directly via Prisma.
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { CitizenOverview, type CitizenComplaintSummary } from '@/components/views/CitizenViews';
import { OPEN_COMPLAINT_STATUSES } from '@/types';

export const dynamic = 'force-dynamic';

export default async function CitizenDashboard() {
  const user = await getSessionUser();
  if (!user) return null;

  let totalCount = 0;
  let activeCount = 0;
  let resolvedCount = 0;
  let recentComplaints: CitizenComplaintSummary[] = [];

  try {
    [totalCount, activeCount, resolvedCount, recentComplaints] = await Promise.all([
      prisma.complaint.count({ where: { citizenId: user.id } }),
      prisma.complaint.count({ where: { citizenId: user.id, status: { in: OPEN_COMPLAINT_STATUSES } } }),
      prisma.complaint.count({ where: { citizenId: user.id, status: 'RESOLVED' } }),
      prisma.complaint.findMany({
        where: { citizenId: user.id },
        include: { department: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);
  } catch (err: unknown) {
    console.warn('Citizen dashboard DB query error:', err instanceof Error ? err.message : err);
  }

  return (
    <CitizenOverview
      userName={user.name}
      totalCount={totalCount}
      activeCount={activeCount}
      resolvedCount={resolvedCount}
      recentComplaints={recentComplaints}
    />
  );
}
