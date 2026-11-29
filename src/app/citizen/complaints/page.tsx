// Next.js Server Component (/citizen/complaints): parses search/filter query params and renders paginated citizen filings.
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { CitizenComplaintsView } from '@/components/views/CitizenViews';
import { ALL_COMPLAINT_STATUSES, type ComplaintStatus } from '@/types';

export const dynamic = 'force-dynamic';

export default async function CitizenComplaintsPage({
  searchParams,
}: {
  searchParams: { status?: string; search?: string; page?: string };
}) {
  const user = await getSessionUser();
  if (!user) return null;

  const status =
    searchParams.status && ALL_COMPLAINT_STATUSES.includes(searchParams.status as ComplaintStatus)
      ? (searchParams.status as ComplaintStatus)
      : undefined;
  const search = searchParams.search?.trim() || undefined;
  const parsedPage = parseInt(searchParams.page || '1', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;
  const limit = 10;

  const where: any = { citizenId: user.id };
  if (status) where.status = status;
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
        department: { select: { name: true } },
        images: { take: 1, select: { storageUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);

  return (
    <CitizenComplaintsView
      total={total}
      complaints={complaints}
      page={page}
      totalPages={Math.ceil(total / limit)}
      status={status}
      search={search}
    />
  );
}
