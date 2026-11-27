import React from 'react';
import { prisma } from '@/lib/db/prisma';
import { Card, CardContent } from '@/components/ui/card';
import { PriorityBadge } from '@/components/ui/badge';
import { Priority } from '@/types';
import { Building2, Tag, Workflow } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminRoutingPage() {
  const [categories, rules] = await Promise.all([
    prisma.complaintCategory.findMany({
      include: { defaultDepartment: { select: { name: true } } },
      orderBy: { name: 'asc' },
    }),
    prisma.routingRule.findMany({
      include: {
        department: { select: { name: true, code: true } },
        category: { select: { name: true } },
      },
      orderBy: { createdAt: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-ink">
          Routing rules and categories
        </h1>
        <p className="text-xs text-ink-secondary mt-1">
          Active keyword rules and civic categories used by the department routing engine
        </p>
      </div>

      {/* Routing Rules Section */}
      <div className="space-y-3">
        <h2 className="text-sm font-medium text-ink flex items-center gap-2">
          <Workflow className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Keyword routing rules ({rules.length})</span>
        </h2>

        <div className="bg-white rounded-xl border border-black/[0.08] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-black/[0.08] text-ink-secondary font-medium">
                  <th className="px-4 py-3">Trigger keywords</th>
                  <th className="px-4 py-3">Target department</th>
                  <th className="px-4 py-3">Associated category</th>
                  <th className="px-4 py-3">Default priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {rules.map((rule) => (
                  <tr key={rule.id} className="hover:bg-neutral-50/70 transition-colors duration-150">
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-ink bg-neutral-100 px-2 py-1 rounded border border-black/[0.06]">
                        {rule.keywords}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="font-medium text-ink inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                        {rule.department.name} ({rule.department.code})
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-ink-secondary">
                      {rule.category?.name || 'Any category'}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <PriorityBadge priority={rule.priority as Priority} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Civic Categories Section */}
      <div className="space-y-3">
        <h2 className="text-sm font-medium text-ink flex items-center gap-2">
          <Tag className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Active civic categories ({categories.length})</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Card key={cat.id}>
              <CardContent className="p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-ink-muted bg-neutral-100 px-2 py-0.5 rounded border border-black/[0.06]">
                    {cat.code}
                  </span>
                  <PriorityBadge priority={cat.defaultPriority as Priority} />
                </div>
                <h3 className="font-medium text-ink text-sm">{cat.name}</h3>
                <p className="text-ink-secondary leading-relaxed">{cat.description}</p>
                <div className="pt-2 border-t border-black/[0.06] text-ink-muted">
                  <span>Default department: </span>
                  <span className="font-medium text-ink">
                    {cat.defaultDepartment?.name || 'General administration'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
