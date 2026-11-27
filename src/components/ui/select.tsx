import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, id, children, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-ink">
            {label}
          </label>
        )}
        <select
          id={inputId}
          ref={ref}
          className={cn(
            'flex h-10 w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-700/30 focus-visible:border-gov-700 disabled:cursor-not-allowed disabled:bg-neutral-50 transition-colors duration-150',
            error && 'border-red-500 focus-visible:ring-red-500/30 focus-visible:border-red-600',
            className
          )}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-xs text-red-700 mt-1">{error}</p>}
        {helperText && !error && <p className="text-xs text-ink-muted mt-1">{helperText}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';
