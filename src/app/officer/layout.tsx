// Next.js Nested Layout (/officer/*): enforces OFFICER or ADMIN role on the server and renders the Officer sub-navigation bar.
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth/session';
import { PortalNav } from '@/components/layout/PortalNav';

export default async function OfficerLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (user.role !== 'OFFICER' && user.role !== 'ADMIN') redirect('/citizen');

  return (
    <div className="min-h-screen bg-slate-100/70">
      <PortalNav role="OFFICER" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
    </div>
  );
}
