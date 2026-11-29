// Next.js Server Component (/admin/users): loads the latest 50 registered user accounts.
import { prisma } from '@/lib/db/prisma';
import { AdminUsersView } from '@/components/views/AdminViews';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
  const [totalUsers, users] = await Promise.all([
    prisma.user.count(),
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        officerProfile: {
          select: { employeeId: true, department: { select: { name: true } } },
        },
        _count: { select: { complaintsSubmitted: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
  ]);

  return <AdminUsersView totalUsers={totalUsers} users={users} />;
}
