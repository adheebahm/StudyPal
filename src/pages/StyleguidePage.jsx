import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  ProgressRing,
  Select,
  Skeleton,
  SlideOver,
  StudyPalLogo,
} from '../components/ui/index.js';
import { UrgencyBadge } from '../components/UrgencyBadge.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

const SWATCHES = [
  { name: 'Primary', token: '--color-primary' },
  { name: 'Accent', token: '--color-accent' },
  { name: 'Warning', token: '--color-warning' },
  { name: 'Danger', token: '--color-danger' },
  { name: 'Canvas', token: '--color-bg' },
  { name: 'Surface', token: '--color-surface' },
  { name: 'Subtle', token: '--color-surface-subtle' },
  { name: 'Border', token: '--color-border' },
];

export function StyleguidePage() {
  const { theme, toggleTheme } = useTheme();
  const { pushToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [slideOpen, setSlideOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="sticky top-0 z-[var(--z-sticky)] border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Link>
            <StudyPalLogo size={28} />
          </div>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
        <div>
          <Badge variant="primary">Design System v1.0</Badge>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">StudyPal Styleguide</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
            Three-layer CSS variable token architecture (primitive → semantic → component), single font (Inter), 8px spacing rhythm, WCAG AA contrast, and accessible UI primitives.
          </p>
        </div>

        {/* Color Tokens */}
        <Card>
          <h2 className="text-lg font-semibold text-ink">Semantic color tokens</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SWATCHES.map((s) => (
              <div key={s.token} className="overflow-hidden rounded-xl border border-border">
                <div className="h-16 w-full" style={{ backgroundColor: `var(${s.token})` }} />
                <div className="bg-surface px-3 py-2">
                  <p className="text-xs font-semibold text-ink">{s.name}</p>
                  <p className="font-mono text-[11px] text-ink-muted">{s.token}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Buttons & Badges */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="space-y-4">
            <h2 className="text-lg font-semibold text-ink">Buttons</h2>
            <div className="flex flex-wrap gap-2.5">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="accent">Accent</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="dangerOutline">Danger outline</Button>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-semibold text-ink">Badges &amp; urgency labels</h2>
            <div className="flex flex-wrap gap-2">
              <Badge>Neutral</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <UrgencyBadge dueAt={new Date(Date.now() - 86_400_000 * 2).toISOString()} />
              <UrgencyBadge dueAt={new Date(Date.now() + 86_400_000).toISOString()} />
              <UrgencyBadge dueAt={new Date(Date.now() + 86_400_000 * 9).toISOString()} />
              <UrgencyBadge dueAt={new Date().toISOString()} done />
            </div>
          </Card>
        </div>

        {/* Forms */}
        <Card>
          <h2 className="text-lg font-semibold text-ink">Form controls</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            <Input label="Subject name" required placeholder="e.g., Operating Systems" helper="Displayed on deadlines and insights." />
            <Input label="Validation error" defaultValue="Invalid value" error="Please enter a valid due date." />
            <Select label="Credits">
              <option>3 credits</option>
              <option>4 credits</option>
            </Select>
          </div>
        </Card>

        {/* Feedback, Progress, Overlays */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="flex flex-col items-center justify-center gap-4">
            <h2 className="w-full text-left text-lg font-semibold text-ink">Progress rings</h2>
            <div className="flex items-center gap-6">
              <ProgressRing value={68} size={96} tone="primary" sublabel="Plan" />
              <ProgressRing value={40} size={96} tone="accent" sublabel="Skills" />
            </div>
          </Card>

          <Card className="space-y-3">
            <h2 className="text-lg font-semibold text-ink">Overlays &amp; toasts</h2>
            <div className="flex flex-col gap-2">
              <Button variant="secondary" onClick={() => setModalOpen(true)}>
                Open modal dialog
              </Button>
              <Button variant="secondary" onClick={() => setSlideOpen(true)}>
                Open slide-over panel
              </Button>
              <Button
                variant="accent"
                onClick={() =>
                  pushToast({
                    title: 'Deadline completed',
                    description: 'Click Undo to restore.',
                    tone: 'success',
                    actionLabel: 'Undo',
                    onAction: () => pushToast({ title: 'Restored', tone: 'info' }),
                  })
                }
              >
                Trigger toast with Undo
              </Button>
            </div>
          </Card>

          <Card className="space-y-3">
            <h2 className="text-lg font-semibold text-ink">Skeleton loaders</h2>
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-10 w-32" />
          </Card>
        </div>

        <EmptyState
          title="Sample empty state"
          description="Every data view includes calm loading, empty, error, and success states."
          action={<Button size="sm">Primary action</Button>}
        />
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Accessible Modal" description="Supports Esc to close and subtle scrim backdrop." footer={<Button onClick={() => setModalOpen(false)}>Done</Button>}>
        <p className="text-sm text-ink-secondary">Focus rings, contrast, and responsive padding adapt automatically in both light and dark themes.</p>
      </Modal>

      <SlideOver open={slideOpen} onClose={() => setSlideOpen(false)} title="Slide-over panel" description="Used for add/edit flows without losing page context." footer={<Button onClick={() => setSlideOpen(false)}>Close panel</Button>}>
        <Input label="Example input" placeholder="Type something..." />
      </SlideOver>
    </div>
  );
}
