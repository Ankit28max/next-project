import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center bg-paper px-4 py-20">
      <div className="max-w-md w-full text-center space-y-4">
        <p className="font-mono text-xs text-ink-muted tabular-nums">404</p>
        <h1 className="font-serif text-3xl font-normal text-ink">Page not found</h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          The page or docket you requested does not exist or may have moved.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            Return home
          </Link>
          <Link href="/track" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Track a docket
          </Link>
        </div>
      </div>
    </div>
  );
}
