import * as React from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const baseStyles =
  'inline-flex items-center justify-center font-medium rounded-lg transition-[background-color,border-color,color,transform] duration-150 ease-civic active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-gov-900 text-white hover:bg-gov-800 focus-visible:ring-gov-700 shadow-xs',
  secondary: 'bg-neutral-100 text-ink hover:bg-neutral-200 focus-visible:ring-gov-500',
  outline:
    'border border-black/15 bg-white text-ink hover:bg-neutral-50 hover:border-black/25 focus-visible:ring-gov-500 shadow-xs',
  ghost: 'text-ink-secondary hover:text-ink hover:bg-black/[0.04] focus-visible:ring-neutral-400',
  danger: 'bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-600 shadow-xs',
  success: 'bg-emerald-700 text-white hover:bg-emerald-800 focus-visible:ring-emerald-600 shadow-xs',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 text-xs px-3.5 gap-1.5',
  md: 'h-10 text-sm px-4 gap-2',
  lg: 'h-11 text-sm px-5 gap-2',
};

export function buttonVariants({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={buttonVariants({ variant, size, className })}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-1.5 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
