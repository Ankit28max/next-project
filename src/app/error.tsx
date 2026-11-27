'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error boundary:', error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center bg-[#fafafa] px-4 py-20">
      <div className="max-w-md w-full rounded-xl border border-black/[0.08] bg-white p-6 text-center space-y-4 shadow-xs">
        <h1 className="text-xl font-medium text-ink">Something went wrong</h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          We could not complete this request. Try again, or return to the home page.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Button variant="primary" size="md" onClick={reset}>
            Try again
          </Button>
          <Link href="/" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
