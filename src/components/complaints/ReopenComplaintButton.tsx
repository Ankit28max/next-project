'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

export function ReopenComplaintButton({ complaintId }: { complaintId: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReopen = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/complaints/${complaintId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'REOPENED',
          remarks: 'Reopened by citizen for further review.',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Could not reopen grievance');
      }
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to reopen grievance');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleReopen}
        isLoading={isLoading}
        className="bg-white"
      >
        <RefreshCw className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
        <span>Reopen grievance</span>
      </Button>
      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
