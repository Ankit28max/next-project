import * as React from 'react';
import { cn } from '@/lib/utils';
import { ComplaintStatus, FraudRiskLevel, Priority } from '@/types';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | 'default'
    | 'secondary'
    | 'outline'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-neutral-100 text-ink-secondary border-black/[0.08]',
    secondary: 'bg-gov-50 text-gov-900 border-gov-200/80',
    outline: 'border-black/15 text-ink-secondary bg-transparent',
    success: 'bg-emerald-50/80 text-emerald-800 border-emerald-200/80',
    warning: 'bg-amber-50/80 text-amber-800 border-amber-200/80',
    danger: 'bg-red-50/80 text-red-800 border-red-200/80',
    info: 'bg-gov-50/90 text-gov-800 border-gov-200/80',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

const statusDotColor: Record<ComplaintStatus, string> = {
  SUBMITTED: 'bg-neutral-400',
  UNDER_REVIEW: 'bg-amber-600',
  ASSIGNED: 'bg-gov-600',
  IN_PROGRESS: 'bg-gov-800',
  AWAITING_CITIZEN_RESPONSE: 'bg-amber-600',
  RESOLVED: 'bg-emerald-600',
  REJECTED: 'bg-red-600',
  REOPENED: 'bg-amber-700',
};

/** Signature municipal case docket stamp */
export function DocketStamp({
  referenceNumber,
  status,
  className,
}: {
  referenceNumber: string;
  status?: ComplaintStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums text-ink bg-neutral-100/90 px-2 py-0.5 rounded-md border border-black/[0.08]',
        className
      )}
    >
      {status && <span className={cn('h-1.5 w-1.5 rounded-full flex-shrink-0', statusDotColor[status])} />}
      <span>{referenceNumber}</span>
    </span>
  );
}

export function StatusBadge({ status }: { status: ComplaintStatus }) {
  const dot = <span className={cn('h-1.5 w-1.5 rounded-full flex-shrink-0', statusDotColor[status] || 'bg-neutral-400')} />;

  switch (status) {
    case 'SUBMITTED':
      return <Badge variant="default">{dot}Submitted</Badge>;
    case 'UNDER_REVIEW':
      return <Badge variant="warning">{dot}Under review</Badge>;
    case 'ASSIGNED':
      return <Badge variant="info">{dot}Assigned</Badge>;
    case 'IN_PROGRESS':
      return <Badge variant="secondary">{dot}In progress</Badge>;
    case 'AWAITING_CITIZEN_RESPONSE':
      return <Badge variant="warning">{dot}Action needed</Badge>;
    case 'RESOLVED':
      return <Badge variant="success">{dot}Resolved</Badge>;
    case 'REJECTED':
      return <Badge variant="danger">{dot}Rejected</Badge>;
    case 'REOPENED':
      return <Badge variant="outline">{dot}Reopened</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  switch (priority) {
    case 'URGENT':
      return <Badge variant="danger" className="font-medium">Urgent</Badge>;
    case 'HIGH':
      return <Badge variant="danger">High</Badge>;
    case 'MEDIUM':
      return <Badge variant="warning">Medium</Badge>;
    case 'LOW':
      return <Badge variant="default">Low</Badge>;
    default:
      return <Badge>{priority}</Badge>;
  }
}

export function FraudRiskBadge({ level, score }: { level?: FraudRiskLevel | null; score?: number | null }) {
  if (!level) return null;

  switch (level) {
    case 'HIGH':
      return (
        <Badge variant="danger" className="tabular-nums">
          High risk ({score ?? 0}%)
        </Badge>
      );
    case 'MEDIUM':
      return (
        <Badge variant="warning" className="tabular-nums">
          Medium risk ({score ?? 0}%)
        </Badge>
      );
    case 'LOW':
      return (
        <Badge variant="success" className="tabular-nums">
          Low risk ({score ?? 0}%)
        </Badge>
      );
    default:
      return null;
  }
}
