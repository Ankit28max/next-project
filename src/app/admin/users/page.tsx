import React from 'react';
import { prisma } from '@/lib/db/prisma';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
  const [totalUsers, users] = await Promise.all([
    prisma.user.count(),
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        officerProfile: {
          select: {
            employeeId: true,
            department: { select: { name: true } },
          },
        },
        _count: { select: { complaintsSubmitted: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          User directory{' '}
          <span className="font-mono text-base text-ink-muted tabular-nums">
            ({totalUsers})
          </span>
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Showing latest {users.length} accounts across citizens, officers, and administrators
        </p>
      </div>

      <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                <th className="px-4 py-3">Name &amp; email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Department / profile</th>
                <th className="px-4 py-3 text-right">Grievances filed</th>
                <th className="px-4 py-3 text-right">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                  <td className="px-4 py-3.5">
                    <span className="font-medium text-ink block">{u.name}</span>
                    <span className="text-xs text-ink-muted font-mono">{u.email}</span>
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Badge
                      variant={
                        u.role === 'ADMIN'
                          ? 'danger'
                          : u.role === 'OFFICER'
                          ? 'info'
                          : 'default'
                      }
                    >
                      {u.role.charAt(0) + u.role.slice(1).toLowerCase()}
                    </Badge>
                  </td>

                  <td className="px-4 py-3.5">
                    {u.officerProfile ? (
                      <div>
                        <span className="font-medium text-ink block">
                          {u.officerProfile.department.name}
                        </span>
                        <span className="text-xs text-ink-muted font-mono">
                          {u.officerProfile.employeeId}
                        </span>
                      </div>
                    ) : u.role === 'ADMIN' ? (
                      <span className="text-ink-secondary">System administrator</span>
                    ) : (
                      <span className="text-ink-muted">Citizen account</span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums text-ink text-right">
                    {u._count.complaintsSubmitted}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-ink-muted font-mono tabular-nums text-right">
                    {formatDate(u.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
