import React, { useMemo, useState } from 'react';
import { BarChart3, Clock, Plus } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Button, Card, EmptyState, Input, Modal, ProgressRing, Select, Skeleton } from '../components/ui/index.js';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatMinutes, getLocalDayKey } from '../lib/format.js';

export function InsightsPage() {
  const { subjects, tasks, studyLogs, loading, logStudySession } = useData();
  const { pushToast } = useToast();
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [minutes, setMinutes] = useState(30);
  const [subjectId, setSubjectId] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const metrics = useMemo(() => {
    const totalMinutes = studyLogs.reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.done).length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Past 14 days minutes
    const daily = [];
    const dayMap = new Map();
    const now = new Date();
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = getLocalDayKey(d);
      const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      const row = { key, label, minutes: 0 };
      daily.push(row);
      dayMap.set(key, row);
    }
    for (const log of studyLogs) {
      const bucket = dayMap.get(getLocalDayKey(log.logged_at));
      if (bucket) bucket.minutes += Number(log.minutes) || 0;
    }

    // By subject
    const subjectNameMap = new Map(subjects.map((s) => [s.id, s.name]));
    const subTotals = new Map();
    for (const log of studyLogs) {
      const name = log.subject_id ? subjectNameMap.get(log.subject_id) || 'Other' : 'Career skills';
      subTotals.set(name, (subTotals.get(name) || 0) + (Number(log.minutes) || 0));
    }
    const bySubject = Array.from(subTotals.entries())
      .map(([name, mins]) => ({ name, minutes: mins }))
      .sort((a, b) => b.minutes - a.minutes);

    return { totalMinutes, totalTasks, completedTasks, completionRate, daily, bySubject };
  }, [studyLogs, tasks, subjects]);

  const handleManualLog = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await logStudySession({
      subject_id: subjectId || null,
      minutes: Number(minutes),
      note: note.trim() || 'Manual study session',
    });
    setSaving(false);
    if (res?.error) {
      pushToast({ title: 'Could not save session', description: res.error, tone: 'error' });
      return;
    }
    pushToast({ title: `Logged ${minutes} min`, tone: 'success' });
    setNote('');
    setMinutes(30);
    setLogModalOpen(false);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-56" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Insights</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Real data only — every chart updates from your logged sessions and completed deadlines.
          </p>
        </div>
        <Button onClick={() => setLogModalOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Log study time
        </Button>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="flex flex-col justify-between">
          <p className="text-sm font-medium text-ink-secondary">Total time logged</p>
          <p className="mt-2 tabular-nums text-3xl font-bold text-ink">{formatMinutes(metrics.totalMinutes)}</p>
          <p className="mt-1 text-xs text-ink-muted">{studyLogs.length} recorded {studyLogs.length === 1 ? 'session' : 'sessions'}</p>
        </Card>
        <Card className="flex flex-col justify-between">
          <p className="text-sm font-medium text-ink-secondary">Tasks completed</p>
          <p className="mt-2 tabular-nums text-3xl font-bold text-ink">
            {metrics.completedTasks} / {metrics.totalTasks}
          </p>
          <p className="mt-1 text-xs text-ink-muted">Across all subjects</p>
        </Card>
        <Card className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-ink-secondary">Completion rate</p>
            <p className="mt-1 text-xs text-ink-muted">
              {metrics.totalTasks === 0 ? 'Add tasks to measure completion.' : 'Share of logged deadlines finished.'}
            </p>
          </div>
          <ProgressRing value={metrics.completionRate} size={84} strokeWidth={8} tone="accent" label="completion rate" />
        </Card>
      </div>

      {studyLogs.length === 0 ? (
        <EmptyState
          icon={BarChart3}
          title="No study sessions recorded yet"
          description="Use the focus timer on your Dashboard or click 'Log study time' above to record real study blocks."
          action={<Button onClick={() => setLogModalOpen(true)}>Log first session</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <h2 className="text-lg font-semibold text-ink">Minutes per day (last 14 days)</h2>
            <p className="mt-0.5 text-xs text-ink-secondary">Daily consistency across exams, assignments, and skills.</p>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.daily} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
                    interval={1}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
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
                  <Bar dataKey="minutes" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} maxBarSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="lg:col-span-5">
            <h2 className="text-lg font-semibold text-ink">Minutes by subject</h2>
            <p className="mt-0.5 text-xs text-ink-secondary">Where your focus time actually went.</p>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.bySubject}
                  layout="vertical"
                  margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid)" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    unit="m"
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={110}
                    tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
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
                    formatter={(val) => [`${val} min`, 'Total']}
                  />
                  <Bar dataKey="minutes" fill="var(--color-chart-2)" radius={[0, 8, 8, 0]} maxBarSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      <Modal
        open={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        title="Log a study session"
        description="Record time spent studying offline so your insights stay accurate."
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setLogModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="manual-log-form" loading={saving}>
              <Clock className="h-4 w-4" aria-hidden="true" />
              Save session
            </Button>
          </>
        }
      >
        <form id="manual-log-form" onSubmit={handleManualLog} className="space-y-4">
          <Input
            label="Minutes studied"
            type="number"
            min={1}
            max={960}
            required
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
          <Select label="Subject (optional)" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
            <option value="">Career skill / general</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
          <Input
            label="Note (optional)"
            placeholder="e.g., Chapter 4 practice problems"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </form>
      </Modal>
    </div>
  );
}
