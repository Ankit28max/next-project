'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert } from '@/components/ui/alert';
import { ComplaintStatus } from '@/types';
import { Send, ShieldCheck } from 'lucide-react';

interface ActionConsoleProps {
  complaintId: string;
  currentStatus: ComplaintStatus;
}

const SELECTABLE_STATUSES: ComplaintStatus[] = [
  'UNDER_REVIEW',
  'ASSIGNED',
  'IN_PROGRESS',
  'AWAITING_CITIZEN_RESPONSE',
  'RESOLVED',
  'REJECTED',
];

export function OfficerActionConsole({ complaintId, currentStatus }: ActionConsoleProps) {
  const router = useRouter();
  const initialStatus: ComplaintStatus = SELECTABLE_STATUSES.includes(currentStatus)
    ? currentStatus
    : 'UNDER_REVIEW';

  const [status, setStatus] = useState<ComplaintStatus>(initialStatus);
  const [remarks, setRemarks] = useState('');
  const [resolutionSummary, setResolutionSummary] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const isTerminalPublicStatus = status === 'RESOLVED' || status === 'REJECTED';

  const handleStatusChange = (nextStatus: ComplaintStatus) => {
    setStatus(nextStatus);
    if (nextStatus === 'RESOLVED' || nextStatus === 'REJECTED') {
      setIsInternal(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/complaints/${complaintId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          remarks: remarks.trim(),
          resolutionSummary: status === 'RESOLVED' ? resolutionSummary.trim() : undefined,
          isInternal: isTerminalPublicStatus ? false : isInternal,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Failed to update status');
      }

      setFeedback({
        type: 'success',
        message: isInternal && !isTerminalPublicStatus
          ? 'Internal department note saved.'
          : `Docket status updated to ${status.toLowerCase().replace(/_/g, ' ')}.`,
      });

      setRemarks('');
      setResolutionSummary('');
      router.refresh();
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Error executing status transition',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="bg-neutral-50/80">
        <CardTitle className="text-sm flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <span>Officer action console</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {feedback && (
          <Alert variant={feedback.type === 'success' ? 'success' : 'danger'}>
            {feedback.message}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            label="Next workflow status"
            value={status}
            onChange={(e) => handleStatusChange(e.target.value as ComplaintStatus)}
          >
            <option value="UNDER_REVIEW">Under review (initial inspection)</option>
            <option value="ASSIGNED">Assigned to field team</option>
            <option value="IN_PROGRESS">In progress (field work active)</option>
            <option value="AWAITING_CITIZEN_RESPONSE">Awaiting citizen response</option>
            <option value="RESOLVED">Mark as resolved</option>
            <option value="REJECTED">Reject complaint</option>
          </Select>

          {status === 'RESOLVED' && (
            <div className="p-3.5 rounded-lg bg-emerald-50/70 border border-emerald-200/80">
              <Textarea
                label="Resolution summary * (visible to citizen)"
                placeholder="Detail the repair or verification completed on site"
                rows={3}
                value={resolutionSummary}
                onChange={(e) => setResolutionSummary(e.target.value)}
                required
              />
            </div>
          )}

          <Textarea
            label="Officer remarks *"
            placeholder="Record inspection findings or dispatch updates"
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            required
          />

          <label
            className={`flex items-start gap-2.5 p-3 rounded-lg border border-black/[0.08] bg-neutral-50 text-xs ${
              isTerminalPublicStatus ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <input
              type="checkbox"
              checked={!isTerminalPublicStatus && isInternal}
              disabled={isTerminalPublicStatus}
              onChange={(e) => setIsInternal(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-black/20 text-gov-900"
            />
            <span className="text-ink-secondary leading-relaxed">
              Internal staff note only (hidden from citizen timeline; disabled for resolved/rejected outcomes)
            </span>
          </label>

          <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>
            <Send className="h-4 w-4" strokeWidth={1.5} />
            <span>
              {isInternal && !isTerminalPublicStatus
                ? 'Save internal note'
                : 'Update status and notify citizen'}
            </span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
