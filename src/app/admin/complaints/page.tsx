// Next.js Server Component (/admin/complaints): queries system-wide complaints with URL filter parameters.
import { prisma } from '@/lib/db/prisma';
import { AdminComplaintsView } from '@/components/views/AdminViews';
import {
  ALL_COMPLAINT_STATUSES,
  ALL_RISK_LEVELS,
  type ComplaintStatus,
  type FraudRiskLevel,
} from '@/types';

export const dynamic = 'force-dynamic';

export default async function AdminComplaintsPage({
  searchParams,
}: {
  searchParams: { departmentId?: string; status?: string; riskLevel?: string; search?: string; page?: string };
}) {
  const departmentId =
    searchParams.departmentId && searchParams.departmentId !== 'ALL' ? searchParams.departmentId : undefined;
  const status =
    searchParams.status && ALL_COMPLAINT_STATUSES.includes(searchParams.status as ComplaintStatus)
      ? (searchParams.status as ComplaintStatus)
      : undefined;
  const riskLevel =
    searchParams.riskLevel && ALL_RISK_LEVELS.includes(searchParams.riskLevel as FraudRiskLevel)
      ? (searchParams.riskLevel as FraudRiskLevel)
      : undefined;
  const search = searchParams.search?.trim() || undefined;
  const parsedPage = parseInt(searchParams.page || '1', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 20;

  const where: any = {};
  if (departmentId) where.departmentId = departmentId;
  if (status) where.status = status;
  if (riskLevel) where.fraudRiskLevel = riskLevel;
  if (search) {
    where.OR = [
      { referenceNumber: { contains: search, mode: 'insensitive' } },
      { title: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [total, complaints, departments] = await Promise.all([
    prisma.complaint.count({ where }),
    prisma.complaint.findMany({
      where,
      include: {
        department: { select: { name: true } },
        citizen: { select: { name: true } },
        assignedOfficer: { select: { user: { select: { name: true } } } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.department.findMany({ select: { id: true, code: true, name: true }, orderBy: { name: 'asc' } }),
  ]);

  return (
    <AdminComplaintsView
      total={total}
      complaints={complaints}
      departments={departments}
      page={page}
      totalPages={Math.ceil(total / limit)}
      departmentId={departmentId}
      status={status}
      riskLevel={riskLevel}
      search={search}
    />
  );
}
