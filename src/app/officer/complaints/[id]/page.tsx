// Next.js Dynamic Route (/officer/complaints/[id]): enforces department scope and loads AI analysis + duplicate links for review.
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { OfficerReviewView } from '@/components/views/OfficerViews';
import type { DuplicateMatchItem } from '@/components/complaints/DuplicateMatchCard';

export const dynamic = 'force-dynamic';

export default async function OfficerComplaintReviewPage({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: {
      citizen: { select: { id: true, name: true, email: true, phone: true } },
      category: { select: { name: true } },
      department: { select: { name: true } },
      assignedOfficer: { select: { employeeId: true, user: { select: { name: true } } } },
      images: { select: { id: true, storageUrl: true, fileName: true, fileSize: true } },
      statusHistory: {
        include: { actor: { select: { name: true, role: true } } },
        orderBy: { createdAt: 'asc' },
      },
      analyses: { orderBy: { createdAt: 'desc' }, take: 1 },
      matchesAsSource: {
        include: {
          matchedComplaint: {
            select: { id: true, referenceNumber: true, title: true, status: true, createdAt: true },
          },
        },
        orderBy: { combinedScore: 'desc' },
      },
      matchesAsTarget: {
        include: {
          complaint: {
            select: { id: true, referenceNumber: true, title: true, status: true, createdAt: true },
          },
        },
        orderBy: { combinedScore: 'desc' },
      },
    },
  });

  if (!complaint) notFound();
  if (
    user.role === 'OFFICER' &&
    (!user.officerProfile?.departmentId || complaint.departmentId !== user.officerProfile.departmentId)
  ) {
    redirect('/officer');
  }

  const analysis = complaint.analyses[0] || null;
  const analysisRaw = (analysis?.rawResult as any) || null;
  const flagReasons: string[] = analysisRaw?.fraudAssessment?.flagReasons || [];
  const recommendedAction: string | null = analysisRaw?.fraudAssessment?.recommendedAction || null;

  const matchMap = new Map<string, DuplicateMatchItem>();
  for (const m of complaint.matchesAsSource) {
    matchMap.set(m.matchedComplaintId, {
      matchedComplaintId: m.matchedComplaintId,
      referenceNumber: m.matchedComplaint.referenceNumber,
      title: m.matchedComplaint.title,
      combinedScore: m.combinedScore,
      textSimilarity: m.textSimilarity,
      imageSimilarity: m.imageSimilarity,
      geographicDistanceKm: m.geographicDistance,
      matchReason: m.matchReason,
      createdAt: m.matchedComplaint.createdAt.toISOString(),
    });
  }
  for (const m of complaint.matchesAsTarget) {
    const existing = matchMap.get(m.complaintId);
    if (!existing || m.combinedScore > existing.combinedScore) {
      matchMap.set(m.complaintId, {
        matchedComplaintId: m.complaintId,
        referenceNumber: m.complaint.referenceNumber,
        title: m.complaint.title,
        combinedScore: m.combinedScore,
        textSimilarity: m.textSimilarity,
        imageSimilarity: m.imageSimilarity,
        geographicDistanceKm: m.geographicDistance,
        matchReason: m.matchReason,
        createdAt: m.complaint.createdAt.toISOString(),
      });
    }
  }

  const formattedMatches = Array.from(matchMap.values()).sort(
    (a, b) => b.combinedScore - a.combinedScore
  );

  return (
    <OfficerReviewView
      complaint={complaint as any}
      modelProvider={analysis?.modelProvider}
      flagReasons={flagReasons}
      recommendedAction={recommendedAction}
      formattedMatches={formattedMatches}
    />
  );
}
