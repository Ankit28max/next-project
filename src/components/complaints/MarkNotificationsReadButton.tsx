'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { CheckCheck } from 'lucide-react';

export function MarkNotificationsReadButton({
  notificationId,
  label = 'Mark all as read',
}: {
  notificationId?: string;
  label?: string;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMarkRead = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notificationId ? { notificationId } : {}),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Could not update notifications');
      }
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update notifications');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-end gap-1">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleMarkRead}
        isLoading={isLoading}
      >
        <CheckCheck className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
        <span>{label}</span>
      </Button>
      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
