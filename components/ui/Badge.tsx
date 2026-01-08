import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', glow, ...props }, ref) => {
    const variants = {
      default: 'bg-zinc-800 text-zinc-300 border-zinc-700',
      success: 'bg-risk-low/20 text-risk-low border-risk-low/40',
      warning: 'bg-risk-medium/20 text-risk-medium border-risk-medium/40',
      danger: 'bg-risk-high/20 text-risk-high border-risk-high/40',
      info: 'bg-accent-cyan/20 text-accent-cyan border-accent-cyan/40',
    };

    const sizes = {
      sm: 'text-xs px-2 py-0.5',
      md: 'text-sm px-2.5 py-1',
      lg: 'text-base px-3 py-1.5',
    };

    const glowStyles = glow && variant === 'danger' ? 'shadow-glow-amber' : '';

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md border font-semibold whitespace-nowrap',
          variants[variant],
          sizes[size],
          glowStyles,
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };

