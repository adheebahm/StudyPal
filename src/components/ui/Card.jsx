import React from 'react';

export function Card({ hover = false, className = '', padding = 'p-5 sm:p-6', children, ...props }) {
  return (
    <div
      className={`rounded-[var(--card-radius)] border border-border bg-[var(--card-bg)] shadow-[var(--card-shadow)] transition-all duration-200 ${
        hover ? 'hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--card-shadow-hover)]' : ''
      } ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

const BADGE_VARIANTS = {
  neutral: 'bg-surface-subtle text-ink-secondary border-border',
  primary: 'bg-primary-soft text-primary-text border-primary-border',
  accent: 'bg-accent-soft text-accent-text border-accent-border',
  warning: 'bg-warning-soft text-warning-text border-warning-border',
  danger: 'bg-danger-soft text-danger-text border-danger-border',
};

export function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral} ${className}`}
    >
      {children}
    </span>
  );
}

export function Skeleton({ className = '' }) {
  return <div className={`skeleton-shimmer rounded-lg ${className}`} aria-hidden="true" />;
}
