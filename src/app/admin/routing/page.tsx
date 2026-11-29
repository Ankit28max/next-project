// Next.js Server Component (/admin/routing): loads active keyword routing rules and civic categories.
import { prisma } from '@/lib/db/prisma';
import { AdminRoutingView } from '@/components/views/AdminViews';

export const dynamic = 'force-dynamic';

export default async function AdminRoutingPage() {
  const [categories, rules] = await Promise.all([
    prisma.complaintCategory.findMany({
      include: { defaultDepartment: { select: { name: true } } },
      orderBy: { name: 'asc' },
    }),
    prisma.routingRule.findMany({
      include: {
        department: { select: { name: true, code: true } },
        category: { select: { name: true } },
      },
      orderBy: { createdAt: 'asc' },
    }),
  ]);

  return <AdminRoutingView rules={rules} categories={categories} />;
}
