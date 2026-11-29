// Next.js Server Component (/admin/audit): loads the latest 100 security and workflow audit logs.
import { prisma } from '@/lib/db/prisma';
import { AdminAuditView } from '@/components/views/AdminViews';

export const dynamic = 'force-dynamic';

export default async function AdminAuditLogsPage() {
  const [totalLogs, logs] = await Promise.all([
    prisma.auditLog.count(),
    prisma.auditLog.findMany({
      include: { actor: { select: { name: true, role: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 100,
    }),
  ]);

  return <AdminAuditView totalLogs={totalLogs} logs={logs} />;
}
