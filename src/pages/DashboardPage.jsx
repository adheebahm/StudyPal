import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  Play,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge, Button, Card, EmptyState, ProgressRing, Skeleton } from '../components/ui/index.js';
import { UrgencyBadge } from '../components/UrgencyBadge.jsx';
import { StudyTimerModal } from '../components/StudyTimerModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { getUserSkillCompletion } from '../lib/skills.js';
import { daysLeft } from '../lib/priority.js';
import {
  formatFullDate,
  formatMinutes,
  formatShortDate,
  getGreeting,
  getLocalDayKey,
  getStartOfWeek,
  isSameLocalDay,
} from '../lib/format.js';

export function DashboardPage() {
  const { openAddTask } = useOutletContext() || {};
  const { user } = useAuth();
  const {
    profile,
    subjects,
    tasks,
    userSkills,
    studyLogs,
    recommendedSkill,
    recommendedSkillObj,
    planSummary,
    loading,
    error,
    refresh,
    toggleTaskDone,
    logStudySession,
    loadSampleData,
  } = useData();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const [timerItem, setTimerItem] = useState(null);
  const [expandedScoreId, setExpandedScoreId] = useState(null);

  const displayName =
    profile.name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Student';

  const stats = useMemo(() => {
    const now = new Date();
    const weekStart = getStartOfWeek(now);
    const dueThisWeek = tasks.filter((t) => {
      if (t.done) return false;
      const d = daysLeft(t.due_at, now);
      return d >= 0 && d <= 7;
    }).length;
    const overdue = planSummary.overdue.length;
    const completedThisWeek = tasks.filter(
      (t) => t.done && t.done_at && new Date(t.done_at) >= weekStart
    ).length;
    const minutesToday = studyLogs
      .filter((l) => isSameLocalDay(l.logged_at, now))
      .reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
    return { dueThisWeek, overdue, completedThisWeek, minutesToday };
  }, [tasks, planSummary.overdue.length, studyLogs]);

  const weeklyChartData = useMemo(() => {
    const map = new Map();
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = getLocalDayKey(d);
      const label = d.toLocaleDateString(undefined, { weekday: 'short' });
      const entry = { key, day: label, minutes: 0 };
      days.push(entry);
      map.set(key, entry);
    }
    for (const log of studyLogs) {
      const key = getLocalDayKey(log.logged_at);
      const bucket = map.get(key);
      if (bucket) bucket.minutes += Number(log.minutes) || 0;
    }
    return days;
  }, [studyLogs]);

  const hasWeeklyMinutes = weeklyChartData.some((d) => d.minutes > 0);
  const skillProgress = useMemo(() => getUserSkillCompletion(userSkills), [userSkills]);

  const upcomingTimeline = useMemo(() => {
    return tasks
      .filter((t) => !t.done && daysLeft(t.due_at) >= 0)
      .sort((a, b) => new Date(a.due_at) - new Date(b.due_at))
      .slice(0, 5);
  }, [tasks]);

  const handleMarkDone = async (taskId, title) => {
    const res = await toggleTaskDone(taskId, true);
    if (res?.error) {
      pushToast({ title: 'Could not update task', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: 'Marked as done',
      description: title,
      tone: 'success',
      actionLabel: 'Undo',
      onAction: () => toggleTaskDone(taskId, false),
    });
  };

  const handleLogMinutes = async (payload) => {
    const res = await logStudySession(payload);
    if (res?.error) {
      pushToast({ title: 'Could not log session', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: `Logged ${payload.minutes} min`,
      description: payload.note || 'Study session saved.',
      tone: 'success',
    });
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Skeleton className="h-72 rounded-2xl lg:col-span-7" />
          <Skeleton className="h-72 rounded-2xl lg:col-span-5" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Could not load your dashboard"
        description={error}
        action={<Button onClick={refresh}>Try again</Button>}
      />
    );
  }

  const focusTask = planSummary.focusTask;

  return (
    <div className="space-y-6">
      {/* Greeting & Primary Focus Card */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-ink-secondary">{formatFullDate()}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {getGreeting()}, {displayName}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatMinutes(profile.free_minutes)} free today
            </Badge>
            <Button size="sm" onClick={() => openAddTask?.()}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add deadline
            </Button>
          </div>
        </div>

        {/* Highlighted Single Most Important Task */}
        {focusTask ? (
          <Card className="mt-5 border-primary-border bg-primary-soft/45">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={focusTask.kind === 'skill' ? 'accent' : 'primary'}>
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Top priority today
                  </Badge>
                  {focusTask.score !== null ? (
                    <Badge variant="neutral">Score {focusTask.score.toFixed(2)}</Badge>
                  ) : null}
                  <span className="tabular-nums text-xs font-semibold text-ink-secondary">
                    {formatMinutes(focusTask.minutes)} recommended
                  </span>
                </div>
                <h2 className="text-xl font-bold text-ink">{focusTask.title}</h2>
                <p className="text-sm text-ink-secondary">
                  {focusTask.subjectName ? `${focusTask.subjectName} — ` : ''}
                  {focusTask.reason}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 md:shrink-0">
                <Button onClick={() => setTimerItem(focusTask)}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Start {focusTask.minutes}m timer
                </Button>
                {focusTask.taskId ? (
                  <Button
                    variant="secondary"
                    onClick={() => handleMarkDone(focusTask.taskId, focusTask.title)}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Mark done
                  </Button>
                ) : null}
              </div>
            </div>
          </Card>
        ) : (
          <Card className="mt-5 border-dashed border-border-strong bg-surface-subtle/40">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-ink">Ready to build your first plan</h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  {subjects.length === 0
                    ? 'Add a subject and a deadline, or load a sample dataset to explore StudyPal.'
                    : 'Add your first exam or assignment to calculate today’s ranked study blocks.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {subjects.length === 0 ? (
                  <Button onClick={() => navigate('/app/subjects')}>Add subjects</Button>
                ) : (
                  <Button onClick={() => openAddTask?.()}>Add first deadline</Button>
                )}
                <Button
                  variant="secondary"
                  onClick={async () => {
                    const res = await loadSampleData();
                    if (!res?.error) {
                      pushToast({ title: 'Sample data loaded', description: 'Explore how StudyPal ranks tasks.', tone: 'info' });
                    }
                  }}
                >
                  Load sample data
                </Button>
              </div>
            </div>
          </Card>
        )}
      </motion.section>

      {/* In-app Alert Banner for deadlines within 3 days */}
      {planSummary.dueSoon.length > 0 ? (
        <div
          role="status"
          className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-warning-border bg-warning-soft px-4 py-3.5 text-warning-text sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="text-sm">
              <strong>
                {planSummary.dueSoon.length}{' '}
                {planSummary.dueSoon.length === 1 ? 'deadline is' : 'deadlines are'} due within 3 days.
              </strong>{' '}
              Skill time is paused today so you can focus on upcoming submissions.
            </p>
          </div>
          <Link
            to="/app/deadlines"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold underline-offset-2 hover:underline"
          >
            Review deadlines
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      {/* 4 Equal-height Stat Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Study summary statistics">
        {[
          {
            label: 'Due this week',
            value: stats.dueThisWeek,
            sub: 'Next 7 days',
            icon: CalendarClock,
            tone: 'bg-primary-soft text-primary',
          },
          {
            label: 'Overdue',
            value: stats.overdue,
            sub: stats.overdue === 0 ? 'All caught up' : 'Needs attention',
            icon: AlertCircle,
            tone: stats.overdue > 0 ? 'bg-danger-soft text-danger-text' : 'bg-surface-subtle text-ink-muted',
          },
          {
            label: 'Completed this week',
            value: stats.completedThisWeek,
            sub: 'Tasks finished',
            icon: CheckCircle2,
            tone: 'bg-accent-soft text-accent-text',
          },
          {
            label: 'Studied today',
            value: formatMinutes(stats.minutesToday),
            sub: 'Logged focus time',
            icon: Clock,
            tone: 'bg-primary-soft text-primary',
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} hover className="flex h-full flex-col justify-between" padding="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium text-ink-secondary sm:text-sm">{stat.label}</p>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${stat.tone}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-3">
                <p className="tabular-nums text-2xl font-bold text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{stat.sub}</p>
              </div>
            </Card>
          );
        })}
      </section>

      {/* Main 12-column Grid: Today's Plan + Upcoming & Skill Progress */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Today's Plan (7 cols) */}
        <section className="lg:col-span-7">
          <Card className="flex h-full flex-col">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-4">
              <div>
                <h2 className="text-lg font-semibold text-ink">Today&apos;s plan</h2>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {planSummary.skillShareReason} Plan is a suggestion — adjust as needed.
                </p>
              </div>
              <Badge variant="primary" className="tabular-nums">
                {formatMinutes(planSummary.totalPlannedMinutes)} total
              </Badge>
            </div>

            {planSummary.items.length === 0 ? (
              <div className="mt-5">
                <EmptyState
                  icon={CalendarClock}
                  title="No study blocks yet"
                  description="Add an exam, assignment, or choose a target job role to generate a ranked daily plan."
                  action={
                    <Button size="sm" onClick={() => openAddTask?.()}>
                      Add deadline
                    </Button>
                  }
                />
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {planSummary.items.map((item, idx) => {
                  const isExpanded = expandedScoreId === item.id;
                  return (
                    <li
                      key={item.id}
                      className="rounded-2xl border border-border bg-surface-subtle/40 p-4 transition-colors hover:border-border-strong"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white tabular-nums">
                              {idx + 1}
                            </span>
                            <p className="text-sm font-semibold text-ink sm:text-base">
                              {item.title}
                            </p>
                            {item.kind === 'skill' ? (
                              <Badge variant="accent">Skill</Badge>
                            ) : (
                              <Badge variant="neutral">{item.kind === 'exam' ? 'Exam' : 'Assignment'}</Badge>
                            )}
                          </div>
                          <p className="pl-8 text-xs text-ink-secondary sm:text-sm">{item.reason}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pl-8 sm:shrink-0 sm:pl-0">
                          <span className="tabular-nums rounded-lg bg-surface px-2.5 py-1 text-sm font-bold text-ink border border-border">
                            {formatMinutes(item.minutes)}
                          </span>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => setTimerItem(item)}
                            aria-label={`Start timer for ${item.title}`}
                          >
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            Start
                          </Button>
                          {item.taskId ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleMarkDone(item.taskId, item.title)}
                              aria-label={`Mark ${item.title} done`}
                            >
                              <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                              Done
                            </Button>
                          ) : null}
                        </div>
                      </div>

                      {item.breakdown ? (
                        <div className="mt-2.5 pl-8">
                          <button
                            type="button"
                            onClick={() => setExpandedScoreId(isExpanded ? null : item.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline cursor-pointer"
                          >
                            <Info className="h-3.5 w-3.5" aria-hidden="true" />
                            {isExpanded ? 'Hide score breakdown' : `Score ${item.score.toFixed(2)} — why this rank?`}
                          </button>
                          {isExpanded ? (
                            <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-xl border border-border bg-surface p-3 text-xs tabular-nums">
                              <div>
                                <p className="text-ink-muted">Urgency (50%)</p>
                                <p className="mt-0.5 font-semibold text-ink">
                                  {(item.breakdown.urgency * 100).toFixed(0)}%
                                </p>
                              </div>
                              <div>
                                <p className="text-ink-muted">Importance (30%)</p>
                                <p className="mt-0.5 font-semibold text-ink">
                                  {(item.breakdown.importance * 100).toFixed(0)}%
                                </p>
                              </div>
                              <div>
                                <p className="text-ink-muted">Weakness (20%)</p>
                                <p className="mt-0.5 font-semibold text-ink">
                                  {(item.breakdown.weakness * 100).toFixed(0)}%
                                </p>
                              </div>
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Overdue list kept separate as specified */}
            {planSummary.overdue.length > 0 ? (
              <div className="mt-6 rounded-2xl border border-danger-border bg-danger-soft/45 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-danger-text">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    Overdue ({planSummary.overdue.length})
                  </h3>
                  <span className="text-xs text-ink-secondary">Excluded from daily plan</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {planSummary.overdue.map((task) => (
                    <li
                      key={task.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-danger-border/60 bg-surface px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{task.title}</p>
                        <p className="text-xs text-ink-muted">
                          {task.subject_name} · was due {formatShortDate(task.due_at)}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleMarkDone(task.id, task.title)}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Done
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Card>
        </section>

        {/* Right Column: Upcoming Timeline + Skill Progress Ring (5 cols) */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Skill Progress */}
          <Card>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-ink">Career skill progress</h2>
              <Link to="/app/skills" className="text-xs font-semibold text-primary hover:underline">
                Manage skills
              </Link>
            </div>
            {userSkills.length > 0 || profile.job_role ? (
              <div className="mt-4 flex items-center gap-5">
                <ProgressRing
                  value={skillProgress.percent}
                  size={104}
                  strokeWidth={10}
                  tone="accent"
                  sublabel={`${skillProgress.completed}/${skillProgress.total}`}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs font-medium text-ink-muted">
                    {profile.job_role || 'Custom skill list'}
                  </p>
                  <p className="text-base font-semibold text-ink">
                    {recommendedSkill
                      ? `${recommendedSkillObj?.status === 'learning' ? 'Learning' : 'Next'}: ${recommendedSkill}`
                      : 'All skills completed!'}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    {recommendedSkill
                      ? 'Automatically scheduled when deadlines are more than 3 days away.'
                      : 'Add or reopen a skill to include skill time in your plan.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-surface-subtle p-4">
                <div className="flex items-center gap-3">
                  <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
                  <p className="text-sm text-ink-secondary">
                    Pick a field &amp; role or add custom skills to unlock skill blocks.
                  </p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => navigate('/app/skills')}>
                  Choose
                </Button>
              </div>
            )}
          </Card>

          {/* Upcoming Deadlines Timeline */}
          <Card className="flex-1">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <h2 className="text-lg font-semibold text-ink">Upcoming deadlines</h2>
              <Link to="/app/deadlines" className="text-xs font-semibold text-primary hover:underline">
                All deadlines
              </Link>
            </div>
            {upcomingTimeline.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No upcoming deadlines scheduled.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {upcomingTimeline.map((task) => (
                  <li key={task.id} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{task.title}</p>
                      <p className="text-xs text-ink-muted">
                        {task.subject_name} · {formatShortDate(task.due_at)}
                      </p>
                    </div>
                    <UrgencyBadge dueAt={task.due_at} done={task.done} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      {/* Weekly Study Chart */}
      <section>
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-ink">Weekly study minutes</h2>
              <p className="text-xs text-ink-secondary">Real logged focus sessions from the past 7 days.</p>
            </div>
            <Link to="/app/insights" className="text-xs font-semibold text-primary hover:underline">
              Open insights
            </Link>
          </div>
          {!hasWeeklyMinutes ? (
            <EmptyState
              icon={Clock}
              title="No focus sessions logged yet"
              description="Start a timer from Today's plan to log real minutes and see your weekly rhythm."
            />
          ) : (
            <div className="h-64 w-full" aria-label="Bar chart of minutes studied per day over the last 7 days">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyChartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid)" vertical={false} />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    unit="m"
                  />
                  <Tooltip
                    cursor={{ fill: 'var(--color-surface-subtle)', opacity: 0.6 }}
                    contentStyle={{
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '12px',
                      color: 'var(--color-text)',
                      fontSize: '12px',
                    }}
                    formatter={(val) => [`${val} min`, 'Studied']}
                  />
                  <Bar dataKey="minutes" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} maxBarSize={44} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </section>

      <StudyTimerModal
        open={Boolean(timerItem)}
        item={timerItem}
        onClose={() => setTimerItem(null)}
        onLogMinutes={handleLogMinutes}
      />
    </div>
  );
}
