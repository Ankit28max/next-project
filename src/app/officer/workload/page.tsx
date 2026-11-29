// Next.js Server Component (/officer/workload): displays active case distribution across department officers.
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { OfficerNoDepartmentCard, OfficerWorkloadView } from '@/components/views/OfficerViews';

export const dynamic = 'force-dynamic';

export default async function OfficerWorkloadPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const departmentId = user.officerProfile?.departmentId;
  if (user.role === 'OFFICER' && !departmentId) {
    return <OfficerNoDepartmentCard />;
  }

  const officers = await prisma.officerProfile.findMany({
    where: departmentId ? { departmentId } : undefined,
    include: {
      user: { select: { name: true } },
      department: { select: { name: true } },
      complaintsAssigned: { select: { status: true } },
    },
    orderBy: { employeeId: 'asc' },
  });

  return (
    <OfficerWorkloadView
      headingDepartment={user.officerProfile?.department?.name || 'All municipal departments'}
      showDepartmentPerCard={!departmentId}
      officers={officers}
    />
  );
}
