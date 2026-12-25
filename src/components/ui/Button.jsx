import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-primary text-white hover:bg-primary-hover shadow-[var(--shadow-xs)] active:scale-[0.98]',
  secondary:
    'bg-surface text-ink border border-border-strong hover:bg-surface-subtle active:scale-[0.98]',
  accent:
    'bg-accent text-white hover:bg-accent-hover shadow-[var(--shadow-xs)] active:scale-[0.98]',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-surface-subtle hover:text-ink active:scale-[0.98]',
  danger:
    'bg-danger text-white hover:bg-danger-hover shadow-[var(--shadow-xs)] active:scale-[0.98]',
  dangerOutline:
    'bg-surface text-danger-text border border-danger-border hover:bg-danger-soft active:scale-[0.98]',
};

const SIZE_CLASSES = {
  sm: 'min-h-[36px] px-3 py-1.5 text-sm rounded-[var(--radius-sm)] gap-1.5',
  md: 'min-h-[44px] px-4 py-2 text-sm rounded-[var(--radius-md)] gap-2',
  lg: 'min-h-[48px] px-6 py-2.5 text-base rounded-[var(--radius-md)] gap-2',
  icon: 'h-11 w-11 p-0 rounded-[var(--radius-md)]',
  iconSm: 'h-9 w-9 p-0 rounded-[var(--radius-sm)]',
};

export const Button = React.forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    className = '',
    children,
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading;
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={`inline-flex shrink-0 items-center justify-center font-medium transition-all duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
});
