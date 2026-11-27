import * as React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
}

export function Alert({ variant = 'info', title, children, className, ...props }: AlertProps) {
  const styles = {
    info: 'bg-gov-50/80 border-gov-200 text-gov-900',
    success: 'bg-emerald-50/80 border-emerald-200 text-emerald-950',
    warning: 'bg-amber-50/80 border-amber-200 text-amber-950',
    danger: 'bg-red-50/80 border-red-200 text-red-950',
  };

  const icons = {
    info: <Info className="h-4 w-4 text-gov-700 flex-shrink-0 mt-0.5" strokeWidth={1.5} />,
    success: <CheckCircle className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5" strokeWidth={1.5} />,
    warning: <AlertTriangle className="h-4 w-4 text-amber-700 flex-shrink-0 mt-0.5" strokeWidth={1.5} />,
    danger: <AlertCircle className="h-4 w-4 text-red-700 flex-shrink-0 mt-0.5" strokeWidth={1.5} />,
  };

  return (
    <div
      role="alert"
      className={cn('flex items-start gap-3 p-4 rounded-xl border text-sm', styles[variant], className)}
      {...props}
    >
      {icons[variant]}
      <div className="flex-1 space-y-1">
        {title && <p className="font-medium leading-snug">{title}</p>}
        <div className="opacity-90 leading-relaxed text-xs sm:text-sm">{children}</div>
      </div>
    </div>
  );
}
