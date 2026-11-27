import React from 'react';
import { formatDate } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/badge';
import { ComplaintStatus } from '@/types';
import { CheckCircle2, CircleDot } from 'lucide-react';

export interface StatusHistoryItem {
  id: string;
  previousStatus: ComplaintStatus;
  newStatus: ComplaintStatus;
  remarks?: string | null;
  createdAt: string | Date;
  actor?: {
    name: string;
    role: string;
  } | null;
}

interface StatusTimelineProps {
  history: StatusHistoryItem[];
  currentStatus?: ComplaintStatus;
}

export function StatusTimeline({ history }: StatusTimelineProps) {
  if (!history || history.length === 0) {
    return <p className="text-sm text-ink-muted">No status history recorded yet.</p>;
  }

  return (
    <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-black/10">
      {history.map((entry, index) => {
        const isLatest = index === history.length - 1;

        return (
          <div key={entry.id || index} className="relative">
            {/* Timeline icon node */}
            <span
              className={`absolute -left-6 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white ring-4 ring-white ${
                isLatest ? 'text-gov-900' : 'text-emerald-700'
              }`}
            >
              {isLatest ? (
                <CircleDot className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
              )}
            </span>

            {/* Timeline item content */}
            <div className="rounded-lg border border-black/[0.08] bg-neutral-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <StatusBadge status={entry.newStatus} />
                  {entry.actor?.name && (
                    <span className="text-xs text-ink-secondary">
                      by {entry.actor.name}
                    </span>
                  )}
                </div>
                <time className="text-xs text-ink-muted font-mono tabular-nums">
                  {formatDate(entry.createdAt)}
                </time>
              </div>

              {entry.remarks && (
                <p className="text-sm text-ink leading-relaxed mt-1">
                  {entry.remarks}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
