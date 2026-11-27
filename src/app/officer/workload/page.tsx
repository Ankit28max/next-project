import React from 'react';
import { prisma } from '@/lib/db/prisma';
import { getSessionUser } from '@/lib/auth/session';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCheck } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function OfficerWorkloadPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const departmentId = user.officerProfile?.departmentId;

  if (user.role === 'OFFICER' && !departmentId) {
    return (
      <Card className="p-8 text-center space-y-2">
        <h1 className="text-lg font-medium text-ink">No department assigned</h1>
        <p className="text-sm text-ink-secondary">
          Your officer profile is not assigned to a municipal department.
        </p>
      </Card>
    );
  }

  const officers = await prisma.officerProfile.findMany({
    where: departmentId ? { departmentId } : undefined,
    include: {
      user: { select: { name: true } },
      department: { select: { name: true, code: true } },
      complaintsAssigned: {
        select: { id: true, status: true },
      },
    },
    orderBy: { employeeId: 'asc' },
  });

  const headingDepartment =
    user.officerProfile?.department?.name || 'All municipal departments';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Department workload
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          {headingDepartment} · Active ticket allocation across officers
        </p>
      </div>

      {officers.length === 0 ? (
        <Card className="p-8 text-center text-sm text-ink-muted">
          No officers found for this department.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {officers.map((officer) => {
            const totalAssigned = officer.complaintsAssigned.length;
            const activeCases = officer.complaintsAssigned.filter((c) =>
              [
                'SUBMITTED',
                'UNDER_REVIEW',
                'ASSIGNED',
                'IN_PROGRESS',
                'AWAITING_CITIZEN_RESPONSE',
                'REOPENED',
              ].includes(c.status)
            ).length;
            const resolvedCases = officer.complaintsAssigned.filter(
              (c) => c.status === 'RESOLVED'
            ).length;

            return (
              <Card key={officer.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-sm">{officer.user.name}</CardTitle>
                      <p className="text-xs text-ink-muted font-mono mt-0.5">
                        {officer.employeeId} · {officer.designation || 'Field officer'}
                      </p>
                      {!departmentId && (
                        <p className="text-xs text-ink-secondary mt-0.5">
                          {officer.department.name}
                        </p>
                      )}
                    </div>
                    <UserCheck className="h-4 w-4 text-ink-muted flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted">Active workload</span>
                    <span className="font-mono font-medium tabular-nums text-amber-800 text-sm">
                      {activeCases}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-ink-muted">Resolved</span>
                    <span className="font-mono font-medium tabular-nums text-emerald-800 text-sm">
                      {resolvedCases}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-2.5 border-t border-black/[0.06]">
                    <span className="text-ink-muted">Lifetime assigned</span>
                    <span className="font-mono font-medium tabular-nums text-ink">
                      {totalAssigned}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
