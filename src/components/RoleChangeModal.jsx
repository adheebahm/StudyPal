import React, { useEffect, useState } from 'react';
import { AlertTriangle, Check, Plus, ShieldCheck } from 'lucide-react';
import { Badge, Button, Modal } from './ui/index.js';

export function RoleChangeModal({
  open,
  onClose,
  nextField = '',
  nextRole = '',
  keptSkills = [],
  skillsToAdd = [],
  removableSkills = [],
  onConfirm,
}) {
  const [selectedToRemove, setSelectedToRemove] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) setSelectedToRemove([]);
  }, [open]);

  const toggleRemove = (id) => {
    setSelectedToRemove((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = async () => {
    setSaving(true);
    await onConfirm({
      field: nextField,
      jobRole: nextRole,
      skillsToAdd,
      removeSkillIds: selectedToRemove,
    });
    setSaving(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Review skill changes"
      description={`Switching to ${nextRole || 'a custom path'}${nextField ? ` (${nextField})` : ''}. Custom and completed skills are always kept.`}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button loading={saving} onClick={handleConfirm}>
            <Check className="h-4 w-4" aria-hidden="true" />
            Save role change
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        {/* Kept safely */}
        <div className="rounded-xl border border-accent-border bg-accent-soft/40 p-3.5">
          <p className="flex items-center gap-2 text-sm font-semibold text-accent-text">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Always kept ({keptSkills.length})
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            Your custom skills, completed skills, and matching skills from the new role stay untouched.
          </p>
        </div>

        {/* New skills to add */}
        {skillsToAdd.length > 0 ? (
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
              <Plus className="h-4 w-4 text-primary" aria-hidden="true" />
              New skills that will be added ({skillsToAdd.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {skillsToAdd.map((s) => (
                <Badge key={s.name} variant="primary">
                  {s.name}
                </Badge>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-ink-muted">No extra catalog skills need to be added.</p>
        )}

        {/* Ask before removing any old unfinished catalog skills */}
        {removableSkills.length > 0 ? (
          <div className="space-y-2.5 rounded-xl border border-warning-border bg-warning-soft/35 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-warning-text">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Unfinished skills from your previous role ({removableSkills.length})
            </p>
            <p className="text-xs text-ink-secondary">
              All items are kept by default. Tick any skills you want to remove:
            </p>
            <ul className="space-y-2 pt-1">
              {removableSkills.map((skill) => {
                const checked = selectedToRemove.includes(skill.id);
                return (
                  <li key={skill.id} className="flex items-center gap-2.5">
                    <input
                      id={`remove-skill-${skill.id}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRemove(skill.id)}
                      className="h-4 w-4 rounded accent-danger cursor-pointer"
                    />
                    <label
                      htmlFor={`remove-skill-${skill.id}`}
                      className="text-sm text-ink cursor-pointer"
                    >
                      {skill.name}{' '}
                      <span className="text-xs text-ink-muted">
                        ({skill.status === 'learning' ? 'learning' : 'to learn'})
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
