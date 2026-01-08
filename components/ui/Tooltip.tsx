import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TooltipProps {
  content: string;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({ content, children, side = 'top' }: TooltipProps) {
  const [isVisible, setIsVisible] = React.useState(false);

  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={cn(
            'absolute z-50 px-3 py-2 text-sm font-medium text-zinc-50',
            'bg-zinc-900 border border-zinc-700 rounded-lg shadow-elevated',
            'animate-fade-in pointer-events-none whitespace-nowrap',
            positions[side]
          )}
          role="tooltip"
        >
          {content}
          <div
            className={cn(
              'absolute w-2 h-2 bg-zinc-900 border-zinc-700 transform rotate-45',
              side === 'top' && 'bottom-[-5px] left-1/2 -translate-x-1/2 border-r border-b',
              side === 'bottom' && 'top-[-5px] left-1/2 -translate-x-1/2 border-l border-t',
              side === 'left' && 'right-[-5px] top-1/2 -translate-y-1/2 border-r border-t',
              side === 'right' && 'left-[-5px] top-1/2 -translate-y-1/2 border-l border-b'
            )}
          />
        </div>
      )}
    </div>
  );
}
