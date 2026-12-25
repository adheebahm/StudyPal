import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const TONE_STYLES = {
  success: {
    icon: CheckCircle2,
    border: 'border-accent-border',
    iconColor: 'text-accent',
  },
  error: {
    icon: AlertCircle,
    border: 'border-danger-border',
    iconColor: 'text-danger',
  },
  info: {
    icon: Info,
    border: 'border-primary-border',
    iconColor: 'text-primary',
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const dismiss = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    ({ title, description = '', tone = 'info', actionLabel = null, onAction = null, duration = 4500 }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone, actionLabel, onAction }]);
      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration);
        timersRef.current.set(id, timer);
      }
      return id;
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ pushToast, dismiss }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-[72px] z-[var(--z-toast)] flex flex-col items-center gap-2 px-4 sm:items-end sm:px-6 lg:bottom-6 lg:top-auto"
        aria-live="polite"
        aria-atomic="false"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const config = TONE_STYLES[toast.tone] || TONE_STYLES.info;
            const Icon = config.icon;
            return (
              <motion.div
                key={toast.id}
                role="status"
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border bg-surface px-4 py-3 text-ink shadow-[var(--shadow-lg)] ${config.border}`}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${config.iconColor}`} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink">{toast.title}</p>
                  {toast.description ? (
                    <p className="mt-0.5 text-xs text-ink-secondary">{toast.description}</p>
                  ) : null}
                  {toast.actionLabel && toast.onAction ? (
                    <button
                      type="button"
                      onClick={() => {
                        toast.onAction();
                        dismiss(toast.id);
                      }}
                      className="mt-2 inline-flex min-h-[32px] items-center rounded-lg px-2.5 text-xs font-semibold text-primary hover:bg-primary-soft transition-colors"
                    >
                      {toast.actionLabel}
                    </button>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  aria-label="Dismiss notification"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-subtle hover:text-ink transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
