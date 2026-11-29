// Next.js Server Component (/admin/departments): loads municipal departments, staff previews, and case counts.
import { prisma } from '@/lib/db/prisma';
import { AdminDepartmentsView } from '@/components/views/AdminViews';

export const dynamic = 'force-dynamic';

export default async function AdminDepartmentsPage() {
  const departments = await prisma.department.findMany({
    include: {
      _count: { select: { officers: true, complaints: true } },
      officers: { include: { user: { select: { name: true } } }, take: 3 },
    },
    orderBy: { code: 'asc' },
  });

  return <AdminDepartmentsView departments={departments} />;
}
