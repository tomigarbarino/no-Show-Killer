import * as React from 'react';
import { cn, focusRing } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, required, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id || `textarea-${generatedId}`;

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-semibold text-gray-900 dark:text-gray-100"
          >
            {label}
            {required && <span className="text-red-600 ml-1" aria-label="requerido">*</span>}
          </label>
        )}
        
        <textarea
          id={textareaId}
          ref={ref}
          required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
          className={cn(
            'flex min-h-[80px] w-full rounded-lg border bg-white px-4 py-3 text-base',
            'text-gray-900 placeholder:text-gray-500',
            'dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400',
            'border-gray-300 dark:border-gray-600',
            'hover:border-gray-400 dark:hover:border-gray-500',
            error 
              ? 'border-red-500 dark:border-red-400' 
              : 'focus:border-primary-500 dark:focus:border-primary-400',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'resize-y',
            focusRing,
            className
          )}
          {...props}
        />
        
        {error && (
          <p id={`${textareaId}-error`} className="text-sm font-medium text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        )}
        
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className="text-sm text-gray-600 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Textarea };
