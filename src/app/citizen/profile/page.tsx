// Next.js Server Component (/citizen/profile): displays the authenticated user's profile.
import { getSessionUser } from '@/lib/auth/session';
import { ProfileView } from '@/components/views/CitizenViews';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) return null;

  return <ProfileView user={user} />;
}
