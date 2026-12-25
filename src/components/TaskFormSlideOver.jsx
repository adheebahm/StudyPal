import React, { useEffect, useState } from 'react';
import { Button, Input, Select, SlideOver } from './ui/index.js';
import { toLocalDateTimeInput } from '../lib/format.js';

export function TaskFormSlideOver({ open, onClose, initialTask = null, subjects = [], onSave, onNeedSubject }) {
  const isEditing = Boolean(initialTask?.id);
  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [type, setType] = useState('assignment');
  const [dueAt, setDueAt] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initialTask) {
      setTitle(initialTask.title || '');
      setSubjectId(initialTask.subject_id || subjects[0]?.id || '');
      setType(initialTask.type === 'exam' ? 'exam' : 'assignment');
      setDueAt(toLocalDateTimeInput(initialTask.due_at));
    } else {
      setTitle('');
      setSubjectId(subjects[0]?.id || '');
      setType('assignment');
      setDueAt(toLocalDateTimeInput());
    }
    setErrors({});
  }, [open, initialTask, subjects]);

  const validate = () => {
    const next = {};
    if (!title.trim()) next.title = 'Enter a task title (for example, "Linear Algebra midterm").';
    if (!subjectId) next.subjectId = 'Choose a subject first.';
    if (!dueAt || Number.isNaN(new Date(dueAt).getTime())) next.dueAt = 'Select a valid due date and time.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const res = await onSave({
      id: initialTask?.id || null,
      title: title.trim(),
      subject_id: subjectId,
      type,
      due_at: new Date(dueAt).toISOString(),
    });
    setSaving(false);
    if (res?.error) {
      setErrors({ form: res.error });
      return;
    }
    onClose();
  };

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit deadline' : 'Add deadline'}
      description="Exams and assignments feed directly into today's ranked study plan."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="task-slideover-form" loading={saving} disabled={subjects.length === 0}>
            {isEditing ? 'Save changes' : 'Add deadline'}
          </Button>
        </>
      }
    >
      {subjects.length === 0 ? (
        <div className="rounded-xl border border-warning-border bg-warning-soft p-4 text-sm text-warning-text">
          <p className="font-semibold">Add a subject first</p>
          <p className="mt-1">Every exam or assignment belongs to a subject so StudyPal can weight its credits and difficulty.</p>
          {onNeedSubject ? (
            <Button size="sm" variant="secondary" className="mt-3" onClick={() => { onClose(); onNeedSubject(); }}>
              Go to Subjects
            </Button>
          ) : null}
        </div>
      ) : (
        <form id="task-slideover-form" onSubmit={handleSubmit} className="space-y-5" noValidate>
          {errors.form ? (
            <div role="alert" className="rounded-xl border border-danger-border bg-danger-soft px-3.5 py-2.5 text-sm text-danger-text">
              {errors.form}
            </div>
          ) : null}

          <Input
            label="Title"
            required
            placeholder="e.g., Operating Systems quiz"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            error={errors.title}
            autoFocus
          />

          <Select
            label="Subject"
            required
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              if (errors.subjectId) setErrors((prev) => ({ ...prev, subjectId: undefined }));
            }}
            error={errors.subjectId}
          >
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name} ({sub.credits} cr · difficulty {sub.weakness}/5)
              </option>
            ))}
          </Select>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-ink">
              Type <span className="text-danger">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'assignment', label: 'Assignment' },
                { value: 'exam', label: 'Exam' },
              ].map((opt) => {
                const active = type === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setType(opt.value)}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-[var(--radius-md)] border px-3 text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-primary bg-primary-soft text-primary-text'
                        : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <Input
            label="Due date and time"
            type="datetime-local"
            required
            value={dueAt}
            onChange={(e) => {
              setDueAt(e.target.value);
              if (errors.dueAt) setErrors((prev) => ({ ...prev, dueAt: undefined }));
            }}
            helper="After saving, you can export a .ics reminder with 3-day and 1-day calendar alerts."
            error={errors.dueAt}
          />
        </form>
      )}
    </SlideOver>
  );
}
