import React from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function MetricCard({
  label,
  value,
  valueClassName = 'text-ink',
  cardClassName,
  compact = false,
}: {
  label: string;
  value: string | number;
  valueClassName?: string;
  cardClassName?: string;
  compact?: boolean;
}) {
  return (
    <Card className={cn(compact ? 'p-4' : 'p-5', cardClassName)}>
      <p className="text-xs text-ink-muted">{label}</p>
      <p
        className={cn(
          'font-medium tabular-nums leading-none',
          compact ? 'text-2xl mt-1.5' : 'text-3xl mt-2',
          valueClassName
        )}
      >
        {value}
      </p>
    </Card>
  );
}

export function PaginationControls({
  page,
  totalPages,
  totalCount,
  basePath,
  query = {},
  borderTop = false,
}: {
  page: number;
  totalPages: number;
  totalCount?: number;
  basePath: string;
  query?: Record<string, string | undefined>;
  borderTop?: boolean;
}) {
  if (totalPages <= 1) return null;

  const buildHref = (nextPage: number) => {
    const params = new URLSearchParams();
    params.set('page', String(nextPage));
    for (const [key, val] of Object.entries(query)) {
      if (val) params.set(key, val);
    }
    return `${basePath}?${params.toString()}`;
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between text-xs text-ink-muted font-mono tabular-nums',
        borderTop ? 'px-4 py-3 border-t border-black/[0.08]' : 'pt-2'
      )}
    >
      <span>
        Page {page} of {totalPages}
        {totalCount != null ? ` · ${totalCount} total` : ''}
      </span>
      <div className="flex gap-2">
        {page > 1 && (
          <Link href={buildHref(page - 1)} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Previous
          </Link>
        )}
        {page < totalPages && (
          <Link href={buildHref(page + 1)} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            Next
          </Link>
        )}
      </div>
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionHref,
  actionLabel,
  actionIcon: ActionIcon,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  actionIcon?: LucideIcon;
}) {
  return (
    <Card className="p-10 text-center space-y-3">
      <Icon className="mx-auto h-8 w-8 text-ink-muted" strokeWidth={1.5} />
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-ink">{title}</h3>
        <p className="text-xs text-ink-secondary max-w-sm mx-auto">{description}</p>
      </div>
      {actionHref && actionLabel && (
        <div className="pt-1">
          <Link href={actionHref} className={buttonVariants({ variant: 'primary', size: 'sm' })}>
            {ActionIcon && <ActionIcon className="h-4 w-4" strokeWidth={1.5} />}
            <span>{actionLabel}</span>
          </Link>
        </div>
      )}
    </Card>
  );
}

export function StatusSelectOptions() {
  return (
    <>
      <option value="ALL">All statuses</option>
      <option value="SUBMITTED">Submitted</option>
      <option value="UNDER_REVIEW">Under review</option>
      <option value="ASSIGNED">Assigned</option>
      <option value="IN_PROGRESS">In progress</option>
      <option value="AWAITING_CITIZEN_RESPONSE">Action needed</option>
      <option value="RESOLVED">Resolved</option>
      <option value="REJECTED">Rejected</option>
      <option value="REOPENED">Reopened</option>
    </>
  );
}
