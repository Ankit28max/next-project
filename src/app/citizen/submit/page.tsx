// Next.js Server Component (/citizen/submit): fetches active categories on the server and passes them to the client SubmitGrievanceWizard.
import { prisma } from '@/lib/db/prisma';
import { SubmitGrievanceWizard } from '@/components/views/SubmitGrievanceWizard';

export const dynamic = 'force-dynamic';

export default async function SubmitGrievancePage() {
  let categories: Array<{ id: string; name: string }> = [];

  try {
    categories = await prisma.complaintCategory.findMany({
      where: { active: true },
      select: { id: true, name: true },
      orderBy: { name: 'asc' },
    });
  } catch (err: unknown) {
    console.warn('Submit page category query error:', err instanceof Error ? err.message : err);
  }

  return <SubmitGrievanceWizard categories={categories} />;
}
