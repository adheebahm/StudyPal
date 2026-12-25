import React from 'react';
import { motion } from 'framer-motion';

export function ProgressRing({
  value = 0,
  size = 112,
  strokeWidth = 10,
  tone = 'accent',
  label = '',
  sublabel = '',
}) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    tone === 'primary'
      ? 'var(--color-primary)'
      : tone === 'warning'
      ? 'var(--color-warning)'
      : tone === 'danger'
      ? 'var(--color-danger)'
      : 'var(--color-accent)';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={`${clamped}% ${label || 'complete'}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-surface-subtle)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="tabular-nums text-xl font-bold text-ink">{clamped}%</span>
        {sublabel ? <span className="text-[11px] font-medium text-ink-muted">{sublabel}</span> : null}
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action = null }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border-strong bg-surface-subtle/40 px-6 py-10 text-center">
      {Icon ? (
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      ) : null}
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {description ? <p className="mt-1.5 max-w-sm text-sm text-ink-secondary">{description}</p> : null}
      {action ? <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  );
}

export function StudyPalLogo({ collapsed = false, size = 32 }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
        <path
          d="M9 11.5C9 10.1193 10.1193 9 11.5 9H16C17.1046 9 18 9.89543 18 11V23C18 22.1716 17.3284 21.5 16.5 21.5H11.5C10.1193 21.5 9 20.3807 9 19V11.5Z"
          fill="var(--p-white)"
          fillOpacity="0.96"
        />
        <path
          d="M23 11.5C23 10.1193 21.8807 9 20.5 9H18V21.5H20.5C21.8807 21.5 23 20.3807 23 19V11.5Z"
          fill="var(--p-teal-300)"
        />
        <circle cx="20.5" cy="14" r="1.5" fill="var(--color-primary)" />
      </svg>
      {!collapsed ? (
        <span className="text-lg font-bold tracking-tight text-ink">
          Study<span className="text-primary">Pal</span>
        </span>
      ) : null}
    </div>
  );
}
