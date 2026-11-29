// Next.js Server Component (/track): reads URL searchParams (?ref=...) and queries public status history from PostgreSQL.
import { prisma } from '@/lib/db/prisma';
import { PublicTrackView, type PublicTrackComplaint } from '@/components/views/PublicViews';
import type { ComplaintStatus, Priority } from '@/types';

export const dynamic = 'force-dynamic';

export default async function PublicTrackPage({
  searchParams,
}: {
  searchParams: { ref?: string; search?: string };
}) {
  const rawQuery = (searchParams.ref || searchParams.search || '').trim();
  let complaint: PublicTrackComplaint | null = null;
  let queryError: string | null = null;

  if (rawQuery.length > 0 && rawQuery.length <= 64) {
    try {
      const found = await prisma.complaint.findFirst({
        where: { referenceNumber: { equals: rawQuery, mode: 'insensitive' } },
        select: {
          referenceNumber: true,
          title: true,
          status: true,
          priority: true,
          address: true,
          resolutionSummary: true,
          resolvedAt: true,
          createdAt: true,
          category: { select: { name: true } },
          department: { select: { name: true, code: true } },
          statusHistory: {
            where: { isInternal: false },
            select: { id: true, newStatus: true, remarks: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
          },
        },
      });
      if (found) {
        complaint = {
          ...found,
          status: found.status as ComplaintStatus,
          priority: found.priority as Priority,
          statusHistory: found.statusHistory.map((h) => ({
            ...h,
            newStatus: h.newStatus as ComplaintStatus,
          })),
        };
      }
    } catch (err) {
      console.warn('Public track query error:', err);
      queryError = 'Unable to reach the registry right now. Please try again shortly.';
    }
  }

  return <PublicTrackView rawQuery={rawQuery} complaint={complaint} queryError={queryError} />;
}
