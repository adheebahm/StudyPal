import React, { useEffect, useState } from 'react';
import { Button, Input, Select, SlideOver } from './ui/index.js';

const WEAKNESS_LABELS = {
  1: 'Very confident',
  2: 'Comfortable',
  3: 'Moderate',
  4: 'Needs practice',
  5: 'Very challenging',
};

export function SubjectFormSlideOver({ open, onClose, initialSubject = null, onSave }) {
  const isEditing = Boolean(initialSubject?.id);
  const [name, setName] = useState('');
  const [credits, setCredits] = useState(3);
  const [weakness, setWeakness] = useState(3);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initialSubject) {
      setName(initialSubject.name || '');
      setCredits(initialSubject.credits ?? 3);
      setWeakness(initialSubject.weakness ?? 3);
    } else {
      setName('');
      setCredits(3);
      setWeakness(3);
    }
    setErrors({});
  }, [open, initialSubject]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Enter a subject name.';
    if (credits < 1 || credits > 6) nextErrors.credits = 'Credits must be between 1 and 6.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    const res = await onSave({
      id: initialSubject?.id || null,
      name: name.trim(),
      credits: Number(credits),
      weakness: Number(weakness),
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
      title={isEditing ? 'Edit subject' : 'Add subject'}
      description="Credits weight importance (30%) and your self-rating weights weakness (20%)."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="subject-slideover-form" loading={saving}>
            {isEditing ? 'Save changes' : 'Add subject'}
          </Button>
        </>
      }
    >
      <form id="subject-slideover-form" onSubmit={handleSubmit} className="space-y-5" noValidate>
        {errors.form ? (
          <div role="alert" className="rounded-xl border border-danger-border bg-danger-soft px-3.5 py-2.5 text-sm text-danger-text">
            {errors.form}
          </div>
        ) : null}

        <Input
          label="Subject name"
          required
          placeholder="e.g., Data Structures"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          error={errors.name}
          autoFocus
        />

        <Select
          label="Credits"
          value={credits}
          onChange={(e) => setCredits(Number(e.target.value))}
          helper="Typical courses are 2 to 4 credits (capped at 4 for importance weighting)."
          error={errors.credits}
        >
          {[1, 2, 3, 4, 5, 6].map((c) => (
            <option key={c} value={c}>
              {c} {c === 1 ? 'credit' : 'credits'}
            </option>
          ))}
        </Select>

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-ink">
            How hard does this subject feel? <span className="text-danger">*</span>
          </legend>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((rating) => {
              const active = Number(weakness) === rating;
              return (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setWeakness(rating)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-[var(--radius-md)] border text-sm font-semibold tabular-nums transition-all cursor-pointer ${
                    active
                      ? 'border-primary bg-primary text-white shadow-[var(--shadow-xs)]'
                      : 'border-border-strong bg-surface text-ink hover:bg-surface-subtle'
                  }`}
                >
                  {rating}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-ink-secondary">
            Selected: <strong className="text-ink">{weakness}/5</strong> — {WEAKNESS_LABELS[weakness]}
          </p>
        </fieldset>
      </form>
    </SlideOver>
  );
}
