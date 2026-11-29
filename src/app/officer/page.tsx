// Next.js Server Component (/officer): loads department-scoped queue counts, high-priority cases, and risk flags.
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { OfficerNoDepartmentCard, OfficerOverview } from '@/components/views/OfficerViews';

export const dynamic = 'force-dynamic';

export default async function OfficerDashboard() {
  const user = await getSessionUser();
  if (!user) return null;

  const departmentId = user.officerProfile?.departmentId;
  if (user.role === 'OFFICER' && !departmentId) {
    return <OfficerNoDepartmentCard />;
  }

  const departmentName =
    user.officerProfile?.department?.name ||
    (user.role === 'ADMIN' ? 'All municipal departments' : 'Unassigned department');
  const whereDept = departmentId ? { departmentId } : {};

  let pendingReview = 0;
  let inProgress = 0;
  let highFraudRiskCount = 0;
  let duplicatesCount = 0;
  let urgentComplaints: any[] = [];
  let suspiciousComplaints: any[] = [];

  try {
    [pendingReview, inProgress, highFraudRiskCount, duplicatesCount, urgentComplaints, suspiciousComplaints] =
      await Promise.all([
        prisma.complaint.count({
          where: {
            ...whereDept,
            status: { in: ['SUBMITTED', 'UNDER_REVIEW', 'ASSIGNED', 'AWAITING_CITIZEN_RESPONSE', 'REOPENED'] },
          },
        }),
        prisma.complaint.count({ where: { ...whereDept, status: 'IN_PROGRESS' } }),
        prisma.complaint.count({ where: { ...whereDept, fraudRiskLevel: 'HIGH' } }),
        prisma.complaint.count({ where: { ...whereDept, duplicateScore: { gte: 0.6 } } }),
        prisma.complaint.findMany({
          where: {
            ...whereDept,
            priority: { in: ['HIGH', 'URGENT'] },
            status: { notIn: ['RESOLVED', 'REJECTED'] },
          },
          include: { citizen: { select: { name: true } } },
          orderBy: { createdAt: 'desc' },
          take: 4,
        }),
        prisma.complaint.findMany({
          where: {
            ...whereDept,
            fraudRiskLevel: { in: ['HIGH', 'MEDIUM'] },
            status: { notIn: ['RESOLVED', 'REJECTED'] },
          },
          include: { citizen: { select: { name: true } } },
          orderBy: { fraudRiskScore: 'desc' },
          take: 3,
        }),
      ]);
  } catch (err: unknown) {
    console.warn('Officer dashboard DB query error:', err instanceof Error ? err.message : err);
  }

  return (
    <OfficerOverview
      employeeId={user.officerProfile?.employeeId || 'ADMIN'}
      userName={user.name}
      departmentName={departmentName}
      pendingReview={pendingReview}
      inProgress={inProgress}
      duplicatesCount={duplicatesCount}
      highFraudRiskCount={highFraudRiskCount}
      urgentComplaints={urgentComplaints}
      suspiciousComplaints={suspiciousComplaints}
    />
  );
}
