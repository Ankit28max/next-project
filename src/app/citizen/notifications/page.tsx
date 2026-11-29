// Next.js Server Component (/citizen/notifications): fetches the signed-in user's notifications.
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { NotificationsView } from '@/components/views/CitizenViews';

export const dynamic = 'force-dynamic';

export default async function NotificationsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const notifications = await prisma.notification.findMany({
    where: { userId: user.id },
    include: { complaint: { select: { id: true, referenceNumber: true } } },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return <NotificationsView notifications={notifications} />;
}
