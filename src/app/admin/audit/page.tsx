import React from 'react';
import { prisma } from '@/lib/db/prisma';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminAuditLogsPage() {
  const [totalLogs, logs] = await Promise.all([
    prisma.auditLog.count(),
    prisma.auditLog.findMany({
      include: {
        actor: { select: { name: true, role: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Audit log{' '}
          <span className="font-mono text-base text-ink-muted tabular-nums">
            ({totalLogs})
          </span>
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Showing latest {logs.length} recorded administrative actions, status transitions, and security events
        </p>
      </div>

      <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">Actor</th>
                <th className="px-4 py-3">Target entity</th>
                <th className="px-4 py-3">Metadata</th>
                <th className="px-4 py-3">IP address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-ink-muted">
                    No audit events recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                    <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums text-ink-muted">
                      {formatDate(log.createdAt)}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="font-mono font-medium text-ink bg-neutral-100 px-2 py-0.5 rounded border border-black/[0.06]">
                        {log.action}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {log.actor ? (
                        <div>
                          <span className="font-medium text-ink block">{log.actor.name}</span>
                          <span className="text-xs text-ink-muted font-mono">
                            {log.actor.email} ({log.actor.role})
                          </span>
                        </div>
                      ) : (
                        <span className="text-ink-muted font-mono">System</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap font-mono text-ink-secondary">
                      {log.entityType}
                      {log.entityId && (
                        <span className="text-xs text-ink-muted block truncate max-w-[140px]">
                          {log.entityId}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 max-w-xs font-mono text-ink-secondary">
                      {log.metadata ? (
                        <pre className="bg-neutral-50 p-2 rounded border border-black/[0.06] text-[11px] overflow-x-auto max-h-20">
                          {JSON.stringify(log.metadata, null, 2)}
                        </pre>
                      ) : (
                        <span className="text-ink-muted">—</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap font-mono tabular-nums text-ink-muted">
                      {log.ipAddress || '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
