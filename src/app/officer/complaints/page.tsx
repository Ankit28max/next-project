// Next.js Server Component (/officer/complaints): parses filter params and renders the department-scoped queue table.
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { OfficerNoDepartmentCard, OfficerQueueView } from '@/components/views/OfficerViews';
import {
  ALL_COMPLAINT_STATUSES,
  ALL_PRIORITIES,
  ALL_RISK_LEVELS,
  type ComplaintStatus,
  type FraudRiskLevel,
  type Priority,
} from '@/types';

export const dynamic = 'force-dynamic';

export default async function OfficerComplaintsQueuePage({
  searchParams,
}: {
  searchParams: { status?: string; priority?: string; riskLevel?: string; search?: string; page?: string };
}) {
  const user = await getSessionUser();
  if (!user) return null;

  const departmentId = user.officerProfile?.departmentId;
  if (user.role === 'OFFICER' && !departmentId) {
    return <OfficerNoDepartmentCard />;
  }

  const status =
    searchParams.status && ALL_COMPLAINT_STATUSES.includes(searchParams.status as ComplaintStatus)
      ? (searchParams.status as ComplaintStatus)
      : undefined;
  const priority =
    searchParams.priority && ALL_PRIORITIES.includes(searchParams.priority as Priority)
      ? (searchParams.priority as Priority)
      : undefined;
  const riskLevel =
    searchParams.riskLevel && ALL_RISK_LEVELS.includes(searchParams.riskLevel as FraudRiskLevel)
      ? (searchParams.riskLevel as FraudRiskLevel)
      : undefined;
  const search = searchParams.search?.trim() || undefined;
  const parsedPage = parseInt(searchParams.page || '1', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 15;

  const where: any = departmentId ? { departmentId } : {};
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (riskLevel) where.fraudRiskLevel = riskLevel;
  if (search) {
    where.OR = [
      { referenceNumber: { contains: search, mode: 'insensitive' } },
      { title: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [total, complaints] = await Promise.all([
    prisma.complaint.count({ where }),
    prisma.complaint.findMany({
      where,
      include: {
        category: { select: { name: true } },
        citizen: { select: { name: true, email: true, phone: true } },
        _count: { select: { matchesAsSource: true, matchesAsTarget: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);

  return (
    <OfficerQueueView
      total={total}
      complaints={complaints}
      page={page}
      totalPages={Math.ceil(total / limit)}
      status={status}
      priority={priority}
      riskLevel={riskLevel}
      search={search}
    />
  );
}
