import React, { useEffect, useState } from 'react';
import { Button, Input, Modal } from './ui/index.js';
import { validateSkillName } from '../lib/skills.js';

const STATUS_OPTIONS = [
  { value: 'todo', label: 'To learn', hint: 'Queued in order' },
  { value: 'learning', label: 'Learning', hint: 'Recommended first' },
  { value: 'done', label: 'Completed', hint: 'Already learned' },
];

export function SkillFormModal({
  open,
  onClose,
  initialSkill = null,
  existingSkills = [],
  onSave,
}) {
  const isEditing = Boolean(initialSkill?.id);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('todo');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(initialSkill?.name || '');
    setStatus(initialSkill?.status || 'todo');
    setError('');
  }, [open, initialSkill]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const check = validateSkillName(name, existingSkills, initialSkill?.id || null);
    if (!check.valid) {
      setError(check.error);
      return;
    }
    setSaving(true);
    const res = await onSave({
      id: initialSkill?.id || null,
      name: check.value,
      status,
    });
    setSaving(false);
    if (res?.error) {
      setError(res.error);
      return;
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit skill' : 'Add custom skill'}
      description="Custom skills count in your daily plan just like catalog skills, even without a job role."
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="skill-form-modal" loading={saving}>
            {isEditing ? 'Save changes' : 'Add skill'}
          </Button>
        </>
      }
    >
      <form id="skill-form-modal" onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Input
          label="Skill name"
          required
          placeholder="e.g., Public speaking or Python pandas"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError('');
          }}
          error={error}
          autoFocus
        />

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-ink">Status</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {STATUS_OPTIONS.map((opt) => {
              const active = status === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatus(opt.value)}
                  aria-pressed={active}
                  className={`flex min-h-[56px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-primary bg-primary-soft text-primary-text'
                      : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle'
                  }`}
                >
                  <span className="text-xs font-semibold text-ink">{opt.label}</span>
                  <span className="text-[11px] text-ink-muted">{opt.hint}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </form>
    </Modal>
  );
}
