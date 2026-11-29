// Next.js Server Component (/admin/officers): loads all officers with their department and assigned workload.
import { prisma } from '@/lib/db/prisma';
import { AdminOfficersView } from '@/components/views/AdminViews';

export const dynamic = 'force-dynamic';

export default async function AdminOfficersPage() {
  const officers = await prisma.officerProfile.findMany({
    include: {
      user: { select: { name: true, email: true, phone: true } },
      department: { select: { name: true } },
      complaintsAssigned: { select: { status: true } },
    },
    orderBy: { employeeId: 'asc' },
  });

  return <AdminOfficersView officers={officers} />;
}
