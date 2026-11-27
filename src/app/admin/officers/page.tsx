import React from 'react';
import { prisma } from '@/lib/db/prisma';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Mail, Phone } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminOfficersPage() {
  const officers = await prisma.officerProfile.findMany({
    include: {
      user: { select: { name: true, email: true, phone: true } },
      department: { select: { name: true } },
      complaintsAssigned: {
        select: { id: true, status: true },
      },
    },
    orderBy: { employeeId: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Department officers
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Field engineers, inspectors, and grievance officers with live queue counts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {officers.map((off) => {
          const activeWorkload = off.complaintsAssigned.filter((c) =>
            [
              'SUBMITTED',
              'UNDER_REVIEW',
              'ASSIGNED',
              'IN_PROGRESS',
              'AWAITING_CITIZEN_RESPONSE',
              'REOPENED',
            ].includes(c.status)
          ).length;
          const resolvedCount = off.complaintsAssigned.filter((c) => c.status === 'RESOLVED').length;

          return (
            <Card key={off.id}>
              <CardContent className="p-5 space-y-4 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="font-mono text-xs text-ink-muted">
                      {off.employeeId}
                    </span>
                    <h2 className="font-medium text-ink text-sm">{off.user.name}</h2>
                    <p className="text-ink-secondary">{off.designation || 'Field officer'}</p>
                  </div>
                  <Badge variant={off.active ? 'success' : 'default'}>
                    {off.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 border border-black/[0.06] space-y-1.5">
                  <div className="flex items-center gap-2 font-medium text-ink">
                    <Building2 className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                    <span>{off.department.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <Mail className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                    <span className="font-mono truncate">{off.user.email}</span>
                  </div>
                  {off.user.phone && (
                    <div className="flex items-center gap-2 text-ink-secondary">
                      <Phone className="h-4 w-4 text-ink-muted flex-shrink-0" strokeWidth={1.5} />
                      <span className="font-mono">{off.user.phone}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/[0.06]">
                  <div>
                    <span className="text-ink-muted block">Active queue</span>
                    <span className="text-lg font-medium text-amber-800 font-mono tabular-nums">
                      {activeWorkload}
                    </span>
                  </div>
                  <div>
                    <span className="text-ink-muted block">Resolved</span>
                    <span className="text-lg font-medium text-emerald-800 font-mono tabular-nums">
                      {resolvedCount}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
