import React from 'react';
import { prisma } from '@/lib/db/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Workflow } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDepartmentsPage() {
  const departments = await prisma.department.findMany({
    include: {
      _count: {
        select: {
          officers: true,
          complaints: true,
          categories: true,
        },
      },
      officers: {
        include: { user: { select: { name: true } } },
        take: 3,
      },
    },
    orderBy: { code: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Municipal departments
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Jurisdiction overview, assigned staff, and case volume
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {departments.map((dept) => (
          <Card key={dept.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-medium text-ink bg-neutral-100 px-2 py-0.5 rounded border border-black/[0.08]">
                  {dept.code}
                </span>
                <CardTitle className="text-sm">{dept.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <p className="text-ink-secondary leading-relaxed">{dept.description}</p>

              {dept.jurisdiction && (
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-black/[0.06] text-ink-secondary">
                  <strong className="font-medium text-ink">Jurisdiction:</strong> {dept.jurisdiction}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-black/[0.06] text-ink-secondary">
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span className="tabular-nums">
                    <strong className="font-medium text-ink">{dept._count.officers}</strong> officers
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Workflow className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span className="tabular-nums">
                    <strong className="font-medium text-ink">{dept._count.complaints}</strong> complaints
                  </span>
                </div>
              </div>

              {dept.officers.length > 0 && (
                <div className="pt-2 text-ink-muted">
                  <span className="font-medium text-ink">Staff: </span>
                  {dept.officers.map((o) => o.user.name).join(', ')}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
