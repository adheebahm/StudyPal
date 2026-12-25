import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Code2,
  Compass,
  FlaskConical,
  GraduationCap,
  Landmark,
  Megaphone,
  Palette,
  Plus,
  Scale,
  Search,
  Sprout,
  Stethoscope,
  Trash2,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';
import { Badge, Button, Input, Modal } from './ui/index.js';
import { CAREER_FIELDS, searchFields, searchRolesInField } from '../data/careers.js';
import { normalizeSkillName } from '../lib/skills.js';

export const FIELD_ICONS = {
  Code2,
  Wrench,
  Briefcase,
  Landmark,
  Megaphone,
  Users,
  Palette,
  Stethoscope,
  FlaskConical,
  Sprout,
  GraduationCap,
  Scale,
  Compass,
  Truck,
  Building2,
  BookOpen,
};

/**
 * Reusable 3-step career selector:
 * 1. Choose a field (searchable icon cards)
 * 2. Choose a job role (searchable list with descriptions)
 * 3. Review skills (for onboarding: tick already learned, remove unwanted, add custom)
 * Always includes "My field or role isn't listed" and optional "Skip for now".
 */
export function CareerPickerFlow({
  initialField = '',
  initialRole = '',
  reviewMode = 'onboarding', // 'onboarding' | 'pickOnly'
  allowSkip = false,
  onSkip = null,
  onBack = null,
  onComplete,
  submitLabel = 'Continue',
}) {
  const [subStep, setSubStep] = useState(1); // 1 field | 2 role | 3 review | 4 custom
  const [fieldQuery, setFieldQuery] = useState('');
  const [roleQuery, setRoleQuery] = useState('');
  const [selectedField, setSelectedField] = useState(() => {
    if (!initialField) return null;
    return CAREER_FIELDS.find((f) => f.name === initialField || f.id === initialField) || null;
  });
  const [selectedRole, setSelectedRole] = useState(null);
  const [customFieldName, setCustomFieldName] = useState(initialField || '');
  const [customRoleName, setCustomRoleName] = useState(initialRole || '');
  const [draftSkills, setDraftSkills] = useState([]);
  const [newSkillText, setNewSkillText] = useState('');
  const [newSkillError, setNewSkillError] = useState('');

  const filteredFields = useMemo(() => searchFields(fieldQuery), [fieldQuery]);
  const filteredRoles = useMemo(
    () => searchRolesInField(selectedField, roleQuery),
    [selectedField, roleQuery]
  );

  const handleSelectField = (field) => {
    setSelectedField(field);
    setRoleQuery('');
    setSubStep(2);
  };

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    const catalogDraft = role.skills.map((s) => ({
      id: `draft-${normalizeSkillName(s.name)}`,
      name: s.name,
      description: s.description,
      source: 'catalog',
      status: 'todo',
    }));
    if (reviewMode === 'pickOnly') {
      onComplete({
        field: selectedField?.name || '',
        jobRole: role.name,
        skills: catalogDraft,
      });
      return;
    }
    setDraftSkills(catalogDraft);
    setNewSkillError('');
    setSubStep(3);
  };

  const openCustomFlow = () => {
    setCustomFieldName(selectedField?.name || '');
    setCustomRoleName('');
    setDraftSkills([]);
    setNewSkillText('');
    setNewSkillError('');
    setSubStep(4);
  };

  const addDraftSkill = (e) => {
    e?.preventDefault();
    const cleaned = newSkillText.trim().replace(/\s+/g, ' ');
    if (!cleaned) {
      setNewSkillError('Enter a skill name.');
      return;
    }
    const key = normalizeSkillName(cleaned);
    if (draftSkills.some((s) => normalizeSkillName(s.name) === key)) {
      setNewSkillError('This skill is already in your list.');
      return;
    }
    setDraftSkills((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: cleaned,
        description: '',
        source: 'custom',
        status: 'todo',
      },
    ]);
    setNewSkillText('');
    setNewSkillError('');
  };

  const toggleDraftDone = (id) => {
    setDraftSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === 'done' ? 'todo' : 'done' } : s))
    );
  };

  const removeDraftSkill = (id) => {
    setDraftSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const finishOnboardingReview = () => {
    onComplete({
      field: selectedField?.name || customFieldName.trim(),
      jobRole: selectedRole?.name || customRoleName.trim(),
      skills: draftSkills,
    });
  };

  return (
    <div className="space-y-5">
      {/* Sub-step indicator */}
      {reviewMode === 'onboarding' ? (
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          {[
            { id: 1, label: 'Field' },
            { id: 2, label: 'Job role' },
            { id: 3, label: subStep === 4 ? 'Custom skills' : 'Review skills' },
          ].map((s, idx) => {
            const active = subStep === s.id || (s.id === 3 && subStep === 4);
            const passed = subStep > s.id && subStep !== 4;
            return (
              <React.Fragment key={s.id}>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                    active
                      ? 'bg-primary-soft text-primary-text'
                      : passed
                      ? 'bg-accent-soft text-accent-text'
                      : 'bg-surface-subtle text-ink-muted'
                  }`}
                >
                  {passed ? <Check className="h-3 w-3" aria-hidden="true" /> : <span>{s.id}.</span>}
                  {s.label}
                </span>
                {idx < 2 ? <span className="text-ink-muted">/</span> : null}
              </React.Fragment>
            );
          })}
        </div>
      ) : null}

      {/* Step 1: Field cards */}
      {subStep === 1 ? (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            <Input
              aria-label="Search fields"
              placeholder="Search 16 fields (e.g., IT, Finance, Health, Law)..."
              value={fieldQuery}
              onChange={(e) => setFieldQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="grid max-h-[360px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {filteredFields.map((field) => {
              const Icon = FIELD_ICONS[field.icon] || Compass;
              const isSelected = selectedField?.id === field.id;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => handleSelectField(field)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary bg-primary-soft/55'
                      : 'border-border bg-surface hover:border-border-strong hover:bg-surface-subtle/50'
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink">{field.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {field.roles.length} roles
                    </p>
                  </div>
                </button>
              );
            })}
            {filteredFields.length === 0 ? (
              <p className="col-span-full rounded-xl border border-dashed border-border-strong p-6 text-center text-sm text-ink-muted">
                No matching fields found. Try using &ldquo;My field or role isn&apos;t listed&rdquo; below.
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {onBack ? (
                <Button variant="secondary" size="sm" onClick={onBack}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </Button>
              ) : null}
              <Button variant="ghost" size="sm" onClick={openCustomFlow}>
                My field or role isn&apos;t listed
              </Button>
            </div>
            {allowSkip && onSkip ? (
              <Button variant="ghost" size="sm" onClick={onSkip}>
                Skip for now
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Step 2: Role list */}
      {subStep === 2 && selectedField ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-ink-muted">Selected field</p>
              <p className="text-sm font-semibold text-ink">{selectedField.name}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSubStep(1)}>
              Change field
            </Button>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            <Input
              aria-label="Search job roles"
              placeholder={`Search roles in ${selectedField.shortName}...`}
              value={roleQuery}
              onChange={(e) => setRoleQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
            {filteredRoles.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => handleSelectRole(role)}
                className="flex w-full items-start justify-between gap-3 rounded-xl border border-border bg-surface p-3.5 text-left transition-all hover:border-primary hover:bg-primary-soft/35 cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-ink">{role.name}</p>
                    <Badge variant="neutral">{role.skills.length} skills</Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {role.description}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              </button>
            ))}
            {filteredRoles.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border-strong p-6 text-center text-sm text-ink-muted">
                No roles match that search. Choose &ldquo;My field or role isn&apos;t listed&rdquo; below to enter one manually.
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSubStep(1)}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </Button>
              <Button variant="ghost" size="sm" onClick={openCustomFlow}>
                My field or role isn&apos;t listed
              </Button>
            </div>
            {allowSkip && onSkip ? (
              <Button variant="ghost" size="sm" onClick={onSkip}>
                Skip for now
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Step 3: Review catalog skills */}
      {subStep === 3 && selectedRole ? (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">{selectedField?.name}</p>
            <h2 className="text-lg font-bold text-ink">{selectedRole.name}</h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Tick skills you already know, remove any you don&apos;t need, or add your own below.
            </p>
          </div>

          <form onSubmit={addDraftSkill} className="flex gap-2">
            <div className="min-w-0 flex-1">
              <Input
                aria-label="Add a custom skill"
                placeholder="Add another skill..."
                value={newSkillText}
                onChange={(e) => {
                  setNewSkillText(e.target.value);
                  if (newSkillError) setNewSkillError('');
                }}
                error={newSkillError}
              />
            </div>
            <Button type="submit" variant="secondary" className="shrink-0 self-start">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add
            </Button>
          </form>

          <ul className="max-h-[280px] divide-y divide-border overflow-y-auto rounded-xl border border-border bg-surface px-3">
            {draftSkills.map((skill) => {
              const done = skill.status === 'done';
              return (
                <li key={skill.id} className="flex items-start gap-3 py-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={done ? `Mark ${skill.name} as to learn` : `Mark ${skill.name} as already learned`}
                    onClick={() => toggleDraftDone(skill.id)}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors cursor-pointer ${
                      done
                        ? 'border-accent bg-accent text-white'
                        : 'border-border-strong bg-surface text-transparent hover:border-primary'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className={`text-sm font-medium ${done ? 'line-through text-ink-muted' : 'text-ink'}`}>
                        {skill.name}
                      </p>
                      {skill.source === 'custom' ? <Badge variant="primary">Custom</Badge> : null}
                      {done ? <Badge variant="accent">Learned</Badge> : null}
                    </div>
                    {skill.description ? (
                      <p className="mt-0.5 text-xs text-ink-muted">{skill.description}</p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDraftSkill(skill.id)}
                    aria-label={`Remove ${skill.name}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-danger-soft hover:text-danger-text transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
            <Button variant="secondary" size="sm" onClick={() => setSubStep(2)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              {allowSkip && onSkip ? (
                <Button variant="ghost" size="sm" onClick={onSkip}>
                  Skip for now
                </Button>
              ) : null}
              <Button onClick={finishOnboardingReview}>
                {submitLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Step 4: Custom field / role / manual skills */}
      {subStep === 4 ? (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-ink">Enter your own field or role</h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Both names are optional. Any skills you add below will be prioritized in your daily plan just like catalog skills.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Field (optional)"
              placeholder="e.g., Sports Science"
              value={customFieldName}
              onChange={(e) => setCustomFieldName(e.target.value)}
            />
            <Input
              label="Target role (optional)"
              placeholder="e.g., Performance Analyst"
              value={customRoleName}
              onChange={(e) => setCustomRoleName(e.target.value)}
            />
          </div>

          {reviewMode === 'onboarding' ? (
            <>
              <form onSubmit={addDraftSkill} className="flex gap-2">
                <div className="min-w-0 flex-1">
                  <Input
                    label="Add skills manually"
                    placeholder="e.g., Video analysis"
                    value={newSkillText}
                    onChange={(e) => {
                      setNewSkillText(e.target.value);
                      if (newSkillError) setNewSkillError('');
                    }}
                    error={newSkillError}
                  />
                </div>
                <Button type="submit" variant="secondary" className="mt-7 shrink-0 self-start">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add
                </Button>
              </form>

              {draftSkills.length > 0 ? (
                <ul className="space-y-2">
                  {draftSkills.map((skill) => (
                    <li
                      key={skill.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5"
                    >
                      <span className="text-sm font-medium text-ink">{skill.name}</span>
                      <button
                        type="button"
                        onClick={() => removeDraftSkill(skill.id)}
                        aria-label={`Remove ${skill.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-danger-soft hover:text-danger-text cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-xl border border-dashed border-border-strong p-4 text-center text-xs text-ink-muted">
                  No skills added yet. You can add them now or anytime from the Skills page.
                </p>
              )}
            </>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
            <Button variant="secondary" size="sm" onClick={() => setSubStep(1)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to catalog
            </Button>
            <div className="flex items-center gap-2">
              {allowSkip && onSkip ? (
                <Button variant="ghost" size="sm" onClick={onSkip}>
                  Skip for now
                </Button>
              ) : null}
              <Button onClick={finishOnboardingReview}>
                {submitLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function CareerPickerModal({
  open,
  onClose,
  title = 'Choose field and job role',
  description = 'Pick from 16 fields and 148 roles, or enter your own.',
  initialField = '',
  initialRole = '',
  onPick,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description} size="lg">
      <CareerPickerFlow
        initialField={initialField}
        initialRole={initialRole}
        reviewMode="pickOnly"
        onComplete={(result) => {
          onPick(result);
          onClose();
        }}
      />
    </Modal>
  );
}
