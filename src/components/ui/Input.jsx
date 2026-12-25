import React, { useId } from 'react';

export const Input = React.forwardRef(function Input(
  { label, helper, error, id, required = false, className = '', rightElement = null, ...props },
  ref
) {
  const autoId = useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink">
          {label}
          {required ? (
            <>
              <span className="ml-1 text-danger" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          ) : null}
        </label>
      ) : null}
      <div className="relative flex items-center">
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : helper ? helperId : undefined}
          className={`min-h-[44px] w-full rounded-[var(--input-radius)] border bg-[var(--input-bg)] px-3.5 py-2 text-base sm:text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 ${
            error ? 'border-danger focus:border-danger focus-visible:ring-danger/25' : 'border-border-strong'
          } ${rightElement ? 'pr-11' : ''} ${className}`}
          {...props}
        />
        {rightElement ? (
          <div className="absolute right-1.5 flex items-center">{rightElement}</div>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger-text">
          {error}
        </p>
      ) : helper ? (
        <p id={helperId} className="text-xs text-ink-muted">
          {helper}
        </p>
      ) : null}
    </div>
  );
});

export function Select({ label, helper, error, id, required = false, className = '', children, ...props }) {
  const autoId = useId();
  const selectId = id || autoId;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label htmlFor={selectId} className="block text-sm font-medium text-ink">
          {label}
          {required ? (
            <>
              <span className="ml-1 text-danger" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </>
          ) : null}
        </label>
      ) : null}
      <select
        id={selectId}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : helper ? helperId : undefined}
        className={`min-h-[44px] w-full rounded-[var(--input-radius)] border bg-[var(--input-bg)] px-3.5 py-2 text-base sm:text-sm text-ink transition-colors duration-150 focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? 'border-danger focus:border-danger' : 'border-border-strong'
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger-text">
          {error}
        </p>
      ) : helper ? (
        <p id={helperId} className="text-xs text-ink-muted">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
