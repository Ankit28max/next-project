// Next.js Dynamic Route (/citizen/complaints/[id]): enforces citizen ownership and renders public grievance details.
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { CitizenComplaintDetailView } from '@/components/views/CitizenViews';

export const dynamic = 'force-dynamic';

export default async function ComplaintDetailPage({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const complaint = await prisma.complaint.findUnique({
    where: { id: params.id },
    include: {
      category: { select: { name: true } },
      department: { select: { name: true } },
      assignedOfficer: { select: { employeeId: true, user: { select: { name: true } } } },
      images: { select: { id: true, storageUrl: true, fileName: true } },
      statusHistory: {
        where: { isInternal: false },
        include: { actor: { select: { name: true, role: true } } },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!complaint) notFound();
  if (user.role === 'CITIZEN' && complaint.citizenId !== user.id) redirect('/citizen');

  return <CitizenComplaintDetailView complaint={complaint as any} />;
}
