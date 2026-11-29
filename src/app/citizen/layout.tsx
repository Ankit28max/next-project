// Next.js Nested Layout (/citizen/*): enforces authentication on the server and renders the Citizen sub-navigation bar.
import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth/session';
import { PortalNav } from '@/components/layout/PortalNav';

export default async function CitizenLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  return (
    <div className="min-h-screen bg-slate-50">
      <PortalNav role="CITIZEN" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
    </div>
  );
}
