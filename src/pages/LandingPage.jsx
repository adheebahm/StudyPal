import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Compass,
  Moon,
  Presentation,
  Scale,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { Badge, Button, Card, ProgressRing, StudyPalLogo } from '../components/ui/index.js';
import { UrgencyBadge } from '../components/UrgencyBadge.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getSampleDataset } from '../lib/sampleData.js';
import { buildDailyPlanSummary } from '../lib/priority.js';
import { getRecommendedUserSkill, getUserSkillCompletion } from '../lib/skills.js';
import { formatMinutes } from '../lib/format.js';

export function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [sampleFreeHours, setSampleFreeHours] = useState(4);

  const sample = useMemo(() => getSampleDataset(), []);
  const sampleTasks = useMemo(() => {
    const map = new Map(sample.subjects.map((s) => [s.id, s]));
    return sample.tasks.map((t) => {
      const s = map.get(t.subject_id);
      return {
        ...t,
        subject_name: s?.name || 'Subject',
        credits: s?.credits ?? 2,
        weakness: s?.weakness ?? 3,
      };
    });
  }, [sample]);

  const sampleRecommendedSkill = useMemo(
    () => getRecommendedUserSkill(sample.userSkills),
    [sample]
  );

  const sampleSkillProgress = useMemo(
    () => getUserSkillCompletion(sample.userSkills),
    [sample]
  );

  const sampleSummary = useMemo(
    () => buildDailyPlanSummary(sampleTasks, sampleFreeHours * 60, sampleRecommendedSkill),
    [sampleTasks, sampleFreeHours, sampleRecommendedSkill]
  );

  return (
    <div className="min-h-dvh bg-bg text-ink">
      {/* Header */}
      <header className="sticky top-0 z-[var(--z-sticky)] border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="focus-visible:rounded-lg">
            <StudyPalLogo />
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="/presentation.html"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink-secondary hover:bg-surface-subtle hover:text-ink transition-colors sm:inline-flex"
            >
              <Presentation className="h-4 w-4" aria-hidden="true" />
              Project deck
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-ink-secondary hover:bg-surface-subtle hover:text-ink transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
            </button>
            {user ? (
              <Link to="/app">
                <Button size="sm">Open dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/auth?mode=login" className="hidden sm:inline-flex">
                  <Button variant="ghost" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/auth?mode=register">
                  <Button size="sm">Get started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="lg:col-span-6"
            >
              <Badge variant="primary" className="mb-4">
                Built for university students
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.1]">
                Know exactly what to study today.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Stop guessing between exams, assignments, and career skills. StudyPal turns your real
                deadlines, course credits, and free hours into a calm, ranked daily plan with plain-language
                reasons and calendar reminders.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to={user ? '/app' : '/auth?mode=register'} className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    {user ? 'Go to my plan' : 'Start planning free'}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <a href="#how-it-works" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    See how scoring works
                  </Button>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  Explainable formula, not a black box
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
                  One-click .ics reminders
                </span>
              </div>
            </motion.div>

            {/* Interactive Sample Preview built from real components */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="lg:col-span-6"
            >
              <Card padding="p-5 sm:p-6" className="relative overflow-hidden shadow-[var(--shadow-lg)]">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold text-ink">Today&apos;s ranked plan</h2>
                      <Badge variant="warning">Sample</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Preview built with live StudyPal components — adjust free hours below.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-subtle px-3 py-1.5">
                    <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <label htmlFor="sample-hours" className="sr-only">
                      Sample free study hours
                    </label>
                    <select
                      id="sample-hours"
                      value={sampleFreeHours}
                      onChange={(e) => setSampleFreeHours(Number(e.target.value))}
                      className="bg-transparent text-xs font-semibold text-ink focus:outline-none cursor-pointer"
                    >
                      {[2, 3, 4, 5, 6].map((h) => (
                        <option key={h} value={h}>
                          {h} free hours
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  {sampleSummary.items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle/50 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary-text tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="truncate text-sm font-semibold text-ink">{item.title}</span>
                          {item.score !== null ? (
                            <Badge variant="primary">Score {item.score.toFixed(2)}</Badge>
                          ) : (
                            <Badge variant="accent">Skill</Badge>
                          )}
                        </div>
                        <p className="pl-8 text-xs text-ink-secondary">{item.reason}</p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pl-8 sm:shrink-0 sm:pl-0">
                        {item.kind !== 'skill' ? (
                          <UrgencyBadge
                            dueAt={sampleTasks.find((t) => t.id === item.taskId)?.due_at}
                          />
                        ) : null}
                        <span className="tabular-nums text-sm font-bold text-ink">
                          {formatMinutes(item.minutes)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <div className="flex items-center gap-3">
                    <ProgressRing value={sampleSkillProgress.percent} size={52} strokeWidth={6} label="sample skill progress" />
                    <div>
                      <p className="text-xs font-medium text-ink-muted">Web developer roadmap</p>
                      <p className="text-sm font-semibold text-ink">
                        Learning: {sampleRecommendedSkill?.name}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-ink-muted max-w-[200px] sm:text-right">
                    {sampleSummary.skillShareReason}
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* 3 Core Features */}
        <section className="border-y border-border bg-surface/60 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Three essentials, without the clutter.
              </h2>
              <p className="mt-2 text-base text-ink-secondary">
                No AI chat noise, no complicated Kanban boards. Everything helps you answer one question: what deserves my focus right now?
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  icon: Scale,
                  title: 'Explainable daily ranking',
                  description:
                    'Every task shows its exact urgency, credit importance, and self-rated difficulty score in 15-minute blocks.',
                  tone: 'bg-primary-soft text-primary',
                },
                {
                  icon: CalendarClock,
                  title: 'Alerts & calendar export',
                  description:
                    'Spot tasks due within 3 days right in the app, and export .ics reminders with 3-day and 1-day alerts to any phone calendar.',
                  tone: 'bg-warning-soft text-warning-text',
                },
                {
                  icon: Compass,
                  title: 'Career skill balance',
                  description:
                    'Automatically shifts free time toward your target job role when exams ease up—and back to deadlines when crunch week arrives.',
                  tone: 'bg-accent-soft text-accent-text',
                },
              ].map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} hover className="flex h-full flex-col">
                    <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${feature.tone}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                How the priority score works
              </h2>
              <p className="mt-3 text-base text-ink-secondary">
                Treat StudyPal&apos;s plan as a calm suggestion — you always make the final call. Here is the exact math behind every recommendation:
              </p>
              <div className="mt-5 rounded-2xl border border-primary-border bg-primary-soft/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-text">
                  Priority formula
                </p>
                <p className="mt-1.5 text-sm font-semibold text-ink tabular-nums">
                  Score = 0.5 × Urgency + 0.3 × Importance + 0.2 × Weakness
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-ink-secondary">
                  <li>• Urgency ramps smoothly over the last 14 days before a deadline.</li>
                  <li>• Importance scales with subject credits (capped at 4).</li>
                  <li>• Weakness reflects your 1–5 confidence self-rating.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  step: '1',
                  title: 'Add your subjects',
                  text: 'Enter credits, how hard each feels (1–5), your target job role, and daily free hours.',
                },
                {
                  step: '2',
                  title: 'Log exams & deadlines',
                  text: 'Capture due dates once and download .ics reminders for your phone calendar.',
                },
                {
                  step: '3',
                  title: 'Follow today’s blocks',
                  text: 'Start a built-in focus timer, mark tasks done, and watch your real progress build.',
                },
              ].map((s) => (
                <Card key={s.step} className="flex h-full flex-col">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white tabular-nums">
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-secondary">{s.text}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="mt-14 flex flex-col items-start justify-between gap-6 border-primary-border bg-primary-soft/50 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-ink">Ready for a calmer semester?</h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Create an account in seconds. Your data stays private to you.
              </p>
            </div>
            <Link to={user ? '/app' : '/auth?mode=register'} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                {user ? 'Open Dashboard' : 'Create free account'}
              </Button>
            </Link>
          </Card>
        </section>
      </main>

      <footer className="border-t border-border bg-surface py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <StudyPalLogo size={24} />
            <span>Calm planning for university students.</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/styleguide" className="hover:text-ink transition-colors">
              Design system
            </Link>
            <a href="/presentation.html" className="hover:text-ink transition-colors">
              Presentation deck
            </a>
            <Link to="/auth?mode=login" className="hover:text-ink transition-colors">
              Log in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
