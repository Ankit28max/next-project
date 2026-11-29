// Next.js Nested Layout (/admin/*): enforces ADMIN role on the server and renders the Admin sub-navigation bar.
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth/session';
import { PortalNav } from '@/components/layout/PortalNav';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'ADMIN') redirect('/citizen');

  return (
    <div className="min-h-screen bg-slate-100">
      <PortalNav role="ADMIN" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
    </div>
  );
}
