import React, { useState } from 'react';
import { BookOpen, CalendarClock, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge, Button, Card, EmptyState, Skeleton } from '../components/ui/index.js';
import { SubjectFormSlideOver } from '../components/SubjectFormSlideOver.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { daysLeft } from '../lib/priority.js';
import { formatShortDate } from '../lib/format.js';

const WEAKNESS_LABEL = {
  1: 'Very confident',
  2: 'Comfortable',
  3: 'Moderate',
  4: 'Needs practice',
  5: 'Very challenging',
};

export function SubjectsPage() {
  const { subjects, tasks, loading, addSubject, updateSubject, deleteSubject, restoreSubject } = useData();
  const { pushToast } = useToast();
  const [formOpen, setFormOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  const handleSave = async (payload) => {
    if (payload.id) {
      const res = await updateSubject(payload.id, payload);
      if (!res?.error) {
        pushToast({ title: 'Subject updated', description: payload.name, tone: 'success' });
      }
      return res;
    }
    const res = await addSubject(payload);
    if (!res?.error) {
      pushToast({ title: 'Subject added', description: payload.name, tone: 'success' });
    }
    return res;
  };

  const handleDelete = async (subject) => {
    const res = await deleteSubject(subject.id);
    if (res?.error) {
      pushToast({ title: 'Could not delete subject', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: 'Subject removed',
      description: `${subject.name} and its linked tasks were removed.`,
      tone: 'info',
      actionLabel: 'Undo',
      onAction: () => restoreSubject(res.deletedSubject, res.deletedTasks),
    });
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-56" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Subjects</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage your semester courses, credit weights, and difficulty self-ratings.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingSubject(null);
            setFormOpen(true);
          }}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add subject
        </Button>
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects yet"
          description="Add your current modules with their credits and how hard they feel so StudyPal can weight your deadlines fairly."
          action={
            <Button
              onClick={() => {
                setEditingSubject(null);
                setFormOpen(true);
              }}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add your first subject
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {subjects.map((sub) => {
            const linked = tasks.filter((t) => t.subject_id === sub.id && !t.done);
            const nextTask = linked
              .filter((t) => daysLeft(t.due_at) >= 0)
              .sort((a, b) => new Date(a.due_at) - new Date(b.due_at))[0];

            return (
              <Card key={sub.id} hover className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-ink">{sub.name}</h2>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <Badge variant="primary">
                          {sub.credits} {sub.credits === 1 ? 'credit' : 'credits'}
                        </Badge>
                        <Badge variant={sub.weakness >= 4 ? 'warning' : 'neutral'}>
                          {linked.length} open {linked.length === 1 ? 'task' : 'tasks'}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        size="iconSm"
                        variant="ghost"
                        aria-label={`Edit ${sub.name}`}
                        onClick={() => {
                          setEditingSubject(sub);
                          setFormOpen(true);
                        }}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="iconSm"
                        variant="ghost"
                        aria-label={`Delete ${sub.name}`}
                        onClick={() => handleDelete(sub)}
                        className="hover:bg-danger-soft hover:text-danger-text"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  {/* Difficulty / Weakness meter */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink-secondary">Difficulty rating</span>
                      <span className="font-semibold text-ink tabular-nums">
                        {sub.weakness}/5 · {WEAKNESS_LABEL[sub.weakness]}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-2 rounded-full ${
                            i <= sub.weakness
                              ? sub.weakness >= 4
                                ? 'bg-warning'
                                : 'bg-primary'
                              : 'bg-surface-subtle'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-subtle/50 px-3.5 py-2.5 text-xs text-ink-secondary">
                  <CalendarClock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {nextTask ? (
                    <span className="truncate">
                      Next: <strong className="text-ink">{nextTask.title}</strong> ({formatShortDate(nextTask.due_at)})
                    </span>
                  ) : (
                    <span>No upcoming deadlines</span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <SubjectFormSlideOver
        open={formOpen}
        onClose={() => setFormOpen(false)}
        initialSubject={editingSubject}
        onSave={handleSave}
      />
    </div>
  );
}
