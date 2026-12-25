import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  List,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { Badge, Button, Card, EmptyState, Input, Select, Skeleton } from '../components/ui/index.js';
import { UrgencyBadge } from '../components/UrgencyBadge.jsx';
import { TaskFormSlideOver } from '../components/TaskFormSlideOver.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { downloadAllIcs, downloadIcs } from '../lib/ics.js';
import { daysLeft } from '../lib/priority.js';
import { formatDateTime, getLocalDayKey } from '../lib/format.js';

export function DeadlinesPage() {
  const { subjects, tasks, loading, addTask, updateTask, toggleTaskDone, deleteTask, restoreTask } = useData();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const [view, setView] = useState('list');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('open');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks
      .filter((t) => {
        if (subjectFilter !== 'all' && t.subject_id !== subjectFilter) return false;
        if (typeFilter !== 'all' && t.type !== typeFilter) return false;
        if (statusFilter === 'open' && t.done) return false;
        if (statusFilter === 'done' && !t.done) return false;
        if (statusFilter === 'overdue' && (t.done || daysLeft(t.due_at) >= 0)) return false;
        if (statusFilter === 'soon' && (t.done || daysLeft(t.due_at) < 0 || daysLeft(t.due_at) > 3)) return false;
        if (q && !t.title.toLowerCase().includes(q) && !t.subject_name.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => new Date(a.due_at) - new Date(b.due_at));
  }, [tasks, search, subjectFilter, typeFilter, statusFilter]);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startWeekday = (firstDay.getDay() + 6) % 7; // Mon=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < startWeekday; i += 1) cells.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(year, month, day));
    }

    const byDay = new Map();
    for (const t of filteredTasks) {
      const key = getLocalDayKey(t.due_at);
      if (!byDay.has(key)) byDay.set(key, []);
      byDay.get(key).push(t);
    }

    return { cells, byDay };
  }, [calendarMonth, filteredTasks]);

  const handleSave = async (payload) => {
    if (payload.id) {
      const res = await updateTask(payload.id, payload);
      if (!res?.error) {
        pushToast({ title: 'Deadline updated', description: payload.title, tone: 'success' });
      }
      return res;
    }
    const res = await addTask(payload);
    if (!res?.error) {
      pushToast({ title: 'Deadline added', description: payload.title, tone: 'success' });
    }
    return res;
  };

  const handleToggleDone = async (task) => {
    const nextDone = !task.done;
    const res = await toggleTaskDone(task.id, nextDone);
    if (res?.error) {
      pushToast({ title: 'Update failed', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: nextDone ? 'Marked as done' : 'Marked as open',
      description: task.title,
      tone: 'success',
      actionLabel: 'Undo',
      onAction: () => toggleTaskDone(task.id, !nextDone),
    });
  };

  const handleDelete = async (task) => {
    const res = await deleteTask(task.id);
    if (res?.error) {
      pushToast({ title: 'Delete failed', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: 'Deadline deleted',
      description: task.title,
      tone: 'info',
      actionLabel: 'Undo',
      onAction: () => restoreTask(res.deletedTask),
    });
  };

  const handleExportOne = (task) => {
    downloadIcs(task);
    pushToast({
      title: 'Calendar file downloaded',
      description: 'Includes 3-day and 1-day alerts. Check your calendar app default alerts.',
      tone: 'success',
    });
  };

  const handleExportAll = () => {
    const ok = downloadAllIcs(tasks);
    if (!ok) {
      pushToast({ title: 'Nothing to export', description: 'Add an open deadline first.', tone: 'info' });
      return;
    }
    pushToast({
      title: 'All open deadlines exported',
      description: 'Open studypal-deadlines.ics to add alerts to your calendar.',
      tone: 'success',
    });
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-24 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Deadlines</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Track exams and assignments, then export <code className="font-mono text-xs">.ics</code> reminders with 3-day and 1-day alerts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleExportAll}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Export all (.ics)
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setEditingTask(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add deadline
          </Button>
        </div>
      </div>

      {/* Filters & View Switch */}
      <Card padding="p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center xl:flex-1">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
              <Input
                aria-label="Search deadlines"
                placeholder="Search by title or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex shrink-0 justify-end xl:hidden">
              <div className="inline-flex rounded-xl border border-border bg-surface-subtle p-1" role="group" aria-label="Switch view">
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-pressed={view === 'list'}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${
                    view === 'list' ? 'bg-surface text-ink shadow-[var(--shadow-xs)]' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                  List
                </button>
                <button
                  type="button"
                  onClick={() => setView('calendar')}
                  aria-pressed={view === 'calendar'}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${
                    view === 'calendar' ? 'bg-surface text-ink shadow-[var(--shadow-xs)]' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Calendar
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 xl:w-[440px] xl:shrink-0">
            <Select aria-label="Filter by subject" value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
              <option value="all">All subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>
            <Select aria-label="Filter by type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="all">All types</option>
              <option value="exam">Exams</option>
              <option value="assignment">Assignments</option>
            </Select>
            <Select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All status</option>
              <option value="open">Open</option>
              <option value="soon">Due in 3d</option>
              <option value="overdue">Overdue</option>
              <option value="done">Completed</option>
            </Select>
          </div>

          <div className="hidden shrink-0 xl:flex">
            <div className="inline-flex rounded-xl border border-border bg-surface-subtle p-1" role="group" aria-label="Switch view">
              <button
                type="button"
                onClick={() => setView('list')}
                aria-pressed={view === 'list'}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${
                  view === 'list' ? 'bg-surface text-ink shadow-[var(--shadow-xs)]' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
                List
              </button>
              <button
                type="button"
                onClick={() => setView('calendar')}
                aria-pressed={view === 'calendar'}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${
                  view === 'calendar' ? 'bg-surface text-ink shadow-[var(--shadow-xs)]' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Calendar
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Content */}
      {tasks.length === 0 ? (
        <EmptyState
          icon={CalendarPlus}
          title="Add your first deadline"
          description="Once you add an exam or assignment, StudyPal will rank it in your daily plan and alert you 3 days before it is due."
          action={
            <Button
              onClick={() => {
                setEditingTask(null);
                setFormOpen(true);
              }}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add deadline
            </Button>
          }
        />
      ) : view === 'list' ? (
        filteredTasks.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No deadlines match your filters"
            description="Try clearing the search query or switching the status filter to All status."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setSubjectFilter('all');
                  setTypeFilter('all');
                  setStatusFilter('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                padding="p-4 sm:p-5"
                className={`transition-opacity ${task.done ? 'opacity-75' : ''}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleDone(task)}
                      aria-label={task.done ? `Mark ${task.title} as open` : `Mark ${task.title} as done`}
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                        task.done
                          ? 'border-accent bg-accent text-white'
                          : 'border-border-strong bg-surface text-transparent hover:border-primary'
                      }`}
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className={`text-sm font-semibold sm:text-base ${task.done ? 'line-through text-ink-muted' : 'text-ink'}`}>
                          {task.title}
                        </p>
                        <Badge variant={task.type === 'exam' ? 'primary' : 'neutral'}>
                          {task.type === 'exam' ? 'Exam' : 'Assignment'}
                        </Badge>
                        <UrgencyBadge dueAt={task.due_at} done={task.done} />
                      </div>
                      <p className="text-xs text-ink-secondary sm:text-sm">
                        {task.subject_name} · {task.credits} cr · Due {formatDateTime(task.due_at)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pl-10 sm:shrink-0 sm:pl-0">
                    {!task.done ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleExportOne(task)}
                        aria-label={`Add ${task.title} to calendar`}
                      >
                        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                        <span className="hidden md:inline">Add to Calendar</span>
                      </Button>
                    ) : null}
                    <Button
                      size="iconSm"
                      variant="ghost"
                      onClick={() => {
                        setEditingTask(task);
                        setFormOpen(true);
                      }}
                      aria-label={`Edit ${task.title}`}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      size="iconSm"
                      variant="ghost"
                      onClick={() => handleDelete(task)}
                      aria-label={`Delete ${task.title}`}
                      className="hover:bg-danger-soft hover:text-danger-text"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )
      ) : (
        /* Calendar Month View */
        <Card padding="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-ink">
              {calendarMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
            </h2>
            <div className="flex items-center gap-1">
              <Button
                size="iconSm"
                variant="secondary"
                aria-label="Previous month"
                onClick={() => setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  const d = new Date();
                  setCalendarMonth(new Date(d.getFullYear(), d.getMonth(), 1));
                }}
              >
                Today
              </Button>
              <Button
                size="iconSm"
                variant="secondary"
                aria-label="Next month"
                onClick={() => setCalendarMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-ink-muted sm:gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-2">
            {calendarDays.cells.map((dateObj, idx) => {
              if (!dateObj) {
                return <div key={`blank-${idx}`} className="min-h-[64px] rounded-xl bg-surface-subtle/25 sm:min-h-[96px]" />;
              }
              const key = getLocalDayKey(dateObj);
              const items = calendarDays.byDay.get(key) || [];
              const isToday = key === getLocalDayKey(new Date());
              return (
                <div
                  key={key}
                  className={`min-h-[64px] overflow-hidden rounded-xl border p-1.5 sm:min-h-[96px] sm:p-2 ${
                    isToday ? 'border-primary bg-primary-soft/35' : 'border-border bg-surface'
                  }`}
                >
                  <p className={`tabular-nums text-xs font-semibold ${isToday ? 'text-primary-text' : 'text-ink-secondary'}`}>
                    {dateObj.getDate()}
                  </p>
                  <div className="mt-1 space-y-1">
                    {items.slice(0, 2).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setEditingTask(t);
                          setFormOpen(true);
                        }}
                        className={`block w-full truncate rounded-md px-1.5 py-0.5 text-left text-[10px] font-medium sm:text-xs cursor-pointer ${
                          t.done
                            ? 'bg-accent-soft text-accent-text line-through'
                            : t.type === 'exam'
                            ? 'bg-primary-soft text-primary-text'
                            : 'bg-surface-subtle text-ink'
                        }`}
                      >
                        {t.title}
                      </button>
                    ))}
                    {items.length > 2 ? (
                      <p className="px-1 text-[10px] text-ink-muted">+{items.length - 2} more</p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <TaskFormSlideOver
        open={formOpen}
        onClose={() => setFormOpen(false)}
        initialTask={editingTask}
        subjects={subjects}
        onSave={handleSave}
        onNeedSubject={() => navigate('/app/subjects')}
      />
    </div>
  );
}
