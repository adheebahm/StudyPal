import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpenCheck,
  Check,
  Compass,
  Download,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Badge, Button, Card, EmptyState, ProgressRing, Skeleton } from '../components/ui/index.js';
import { CareerPickerModal } from '../components/CareerPickerModal.jsx';
import { SkillFormModal } from '../components/SkillFormModal.jsx';
import { RoleChangeModal } from '../components/RoleChangeModal.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import {
  getMissingSkillsForRole,
  getUserSkillCompletion,
  planRoleChangeMerge,
} from '../lib/skills.js';

const STATUS_META = {
  todo: { label: 'To learn', variant: 'neutral' },
  learning: { label: 'Learning', variant: 'primary' },
  done: { label: 'Completed', variant: 'accent' },
};

const NEXT_STATUS = {
  todo: 'learning',
  learning: 'done',
  done: 'todo',
};

export function SkillsPage() {
  const {
    profile,
    userSkills,
    recommendedSkillObj,
    loading,
    addUserSkill,
    updateUserSkill,
    deleteUserSkill,
    restoreUserSkill,
    reorderUserSkills,
    importCatalogSkills,
    applyRoleChange,
  } = useData();
  const { pushToast } = useToast();

  const [rolePickerMode, setRolePickerMode] = useState(null); // null | 'changeRole' | 'importSkills'
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [mergePreview, setMergePreview] = useState(null);

  const progress = useMemo(() => getUserSkillCompletion(userSkills), [userSkills]);
  const missingRoleSkills = useMemo(
    () => getMissingSkillsForRole(profile.job_role, profile.field, userSkills),
    [profile.job_role, profile.field, userSkills]
  );

  const handleSaveSkill = async ({ id, name, status }) => {
    if (id) {
      const res = await updateUserSkill(id, { name, status });
      if (!res?.error) {
        pushToast({ title: 'Skill updated', description: name, tone: 'success' });
      }
      return res;
    }
    const res = await addUserSkill({ name, source: 'custom', status });
    if (!res?.error) {
      pushToast({ title: 'Skill added', description: name, tone: 'success' });
    }
    return res;
  };

  const handleCycleStatus = async (skill) => {
    const next = NEXT_STATUS[skill.status] || 'learning';
    const res = await updateUserSkill(skill.id, { status: next });
    if (res?.error) {
      pushToast({ title: 'Could not update skill', description: res.error, tone: 'error' });
      return;
    }
    const label =
      next === 'learning'
        ? 'Marked as learning'
        : next === 'done'
        ? 'Marked as completed'
        : 'Moved back to to learn';
    pushToast({ title: label, description: skill.name, tone: 'success' });
  };

  const handleSetStatus = async (skill, status) => {
    if (skill.status === status) return;
    const res = await updateUserSkill(skill.id, { status });
    if (res?.error) {
      pushToast({ title: 'Could not update status', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: `Status: ${STATUS_META[status].label}`,
      description: skill.name,
      tone: 'success',
    });
  };

  const handleDelete = async (skill) => {
    const res = await deleteUserSkill(skill.id);
    if (res?.error) {
      pushToast({ title: 'Could not delete skill', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: 'Skill removed',
      description: skill.name,
      tone: 'info',
      actionLabel: 'Undo',
      onAction: () => restoreUserSkill(res.deletedSkill),
    });
  };

  const handleReorder = async (id, direction) => {
    const res = await reorderUserSkills(id, direction);
    if (res?.error) {
      pushToast({ title: 'Could not reorder skill', description: res.error, tone: 'error' });
    }
  };

  const handleCareerPicked = async ({ field, jobRole, skills }) => {
    if (rolePickerMode === 'importSkills') {
      const res = await importCatalogSkills(skills);
      if (res?.error) {
        pushToast({ title: 'Import failed', description: res.error, tone: 'error' });
        return;
      }
      pushToast({
        title: res.added > 0 ? `Imported ${res.added} skills` : 'All role skills already in your list',
        description: jobRole || field || 'Catalog',
        tone: res.added > 0 ? 'success' : 'info',
      });
      return;
    }

    const merge = planRoleChangeMerge(userSkills, skills);
    setMergePreview({
      nextField: field,
      nextRole: jobRole,
      ...merge,
    });
  };

  const handleImportMissingCurrent = async () => {
    const res = await importCatalogSkills(
      missingRoleSkills.map((s) => ({ name: s.name, source: 'catalog', status: 'todo' }))
    );
    if (res?.error) {
      pushToast({ title: 'Could not import skills', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: `Imported ${res.added} role ${res.added === 1 ? 'skill' : 'skills'}`,
      description: profile.job_role,
      tone: 'success',
    });
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-56" />
        <Skeleton className="h-36 w-full rounded-2xl" />
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Skills</h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage catalog and custom skills. StudyPal prioritizes the first skill marked{' '}
            <strong className="text-ink">Learning</strong>, otherwise the first{' '}
            <strong className="text-ink">To learn</strong>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setRolePickerMode('importSkills')}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Import from role
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setEditingSkill(null);
              setSkillModalOpen(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add skill
          </Button>
        </div>
      </div>

      {/* Current Field & Role Card */}
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink-muted">
                {profile.field || 'No field selected'}
              </p>
              <h2 className="truncate text-lg font-bold text-ink">
                {profile.job_role || 'No target role selected'}
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Custom skills count in your daily plan even without a role selected.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingRoleSkills.length > 0 ? (
              <Button variant="secondary" size="sm" onClick={handleImportMissingCurrent}>
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                Add {missingRoleSkills.length} missing role skills
              </Button>
            ) : null}
            <Button variant="secondary" size="sm" onClick={() => setRolePickerMode('changeRole')}>
              {profile.job_role || profile.field ? 'Change field / role' : 'Choose field & role'}
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Progress Summary */}
        <Card className="flex flex-col items-center text-center lg:col-span-4">
          <ProgressRing
            value={progress.percent}
            size={148}
            strokeWidth={12}
            tone="accent"
            sublabel={`${progress.completed} of ${progress.total}`}
            label="skills completed"
          />
          <div className="mt-4 grid w-full grid-cols-3 gap-2 rounded-xl border border-border bg-surface-subtle/50 p-3 text-xs">
            <div>
              <p className="tabular-nums text-base font-bold text-ink">{progress.todo}</p>
              <p className="text-ink-muted">To learn</p>
            </div>
            <div>
              <p className="tabular-nums text-base font-bold text-primary-text">{progress.learning}</p>
              <p className="text-ink-muted">Learning</p>
            </div>
            <div>
              <p className="tabular-nums text-base font-bold text-accent-text">{progress.completed}</p>
              <p className="text-ink-muted">Done</p>
            </div>
          </div>

          {recommendedSkillObj ? (
            <div className="mt-4 w-full rounded-xl border border-accent-border bg-accent-soft/60 p-3.5 text-left">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-accent-text">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {recommendedSkillObj.status === 'learning' ? 'Currently learning' : 'Recommended next'}
              </p>
              <p className="mt-1 text-sm font-bold text-ink">{recommendedSkillObj.name}</p>
            </div>
          ) : (
            <div className="mt-4 w-full rounded-xl border border-border bg-surface-subtle p-3.5 text-xs text-ink-secondary">
              {userSkills.length === 0
                ? 'Add a skill or pick a role to get daily skill blocks.'
                : 'All skills completed! Skill time is 0% until you add or reopen a skill.'}
            </div>
          )}
        </Card>

        {/* Skill List */}
        <Card className="lg:col-span-8">
          <div className="border-b border-border pb-4">
            <h2 className="text-lg font-semibold text-ink">Your skill list ({userSkills.length})</h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Reorder skills with arrows, mark what you are actively learning, or add custom ones anytime.
            </p>
          </div>

          {userSkills.length === 0 ? (
            <div className="mt-5">
              <EmptyState
                icon={Compass}
                title="No skills in your list yet"
                description="Choose a career role from our 16-field catalog or add your own custom skills manually."
                action={
                  <>
                    <Button size="sm" onClick={() => setRolePickerMode('changeRole')}>
                      Browse 16 fields
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setEditingSkill(null);
                        setSkillModalOpen(true);
                      }}
                    >
                      Add custom skill
                    </Button>
                  </>
                }
              />
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border">
              {userSkills.map((skill, idx) => {
                const isNext = recommendedSkillObj?.id === skill.id;
                const statusInfo = STATUS_META[skill.status] || STATUS_META.todo;
                const isDone = skill.status === 'done';

                return (
                  <li
                    key={skill.id}
                    className="flex flex-col gap-3 py-4 first:pt-2 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isDone}
                        aria-label={`Cycle status for ${skill.name} (currently ${statusInfo.label})`}
                        onClick={() => handleCycleStatus(skill)}
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 transition-all cursor-pointer ${
                          isDone
                            ? 'border-accent bg-accent text-white'
                            : skill.status === 'learning'
                            ? 'border-primary bg-primary-soft text-primary-text'
                            : 'border-border-strong bg-surface text-transparent hover:border-primary'
                        }`}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="tabular-nums text-xs font-semibold text-ink-muted">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <p
                            className={`text-sm font-semibold sm:text-base ${
                              isDone ? 'line-through text-ink-muted' : 'text-ink'
                            }`}
                          >
                            {skill.name}
                          </p>
                          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                          {skill.source === 'custom' ? <Badge variant="neutral">Custom</Badge> : null}
                          {isNext ? <Badge variant="accent">Next in plan</Badge> : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-1 pt-0.5">
                          {['todo', 'learning', 'done'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => handleSetStatus(skill, st)}
                              aria-pressed={skill.status === st}
                              className={`min-h-[28px] rounded-md px-2 text-[11px] font-medium transition-colors cursor-pointer ${
                                skill.status === st
                                  ? 'bg-surface-subtle text-ink border border-border-strong'
                                  : 'text-ink-muted hover:bg-surface-subtle hover:text-ink'
                              }`}
                            >
                              {STATUS_META[st].label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 pl-10 sm:pl-0">
                      <Button
                        size="iconSm"
                        variant="ghost"
                        disabled={idx === 0}
                        aria-label={`Move ${skill.name} up`}
                        onClick={() => handleReorder(skill.id, 'up')}
                      >
                        <ArrowUp className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="iconSm"
                        variant="ghost"
                        disabled={idx === userSkills.length - 1}
                        aria-label={`Move ${skill.name} down`}
                        onClick={() => handleReorder(skill.id, 'down')}
                      >
                        <ArrowDown className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="iconSm"
                        variant="ghost"
                        aria-label={`Edit ${skill.name}`}
                        onClick={() => {
                          setEditingSkill(skill);
                          setSkillModalOpen(true);
                        }}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button
                        size="iconSm"
                        variant="ghost"
                        aria-label={`Delete ${skill.name}`}
                        onClick={() => handleDelete(skill)}
                        className="hover:bg-danger-soft hover:text-danger-text"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      <SkillFormModal
        open={skillModalOpen}
        onClose={() => setSkillModalOpen(false)}
        initialSkill={editingSkill}
        existingSkills={userSkills}
        onSave={handleSaveSkill}
      />

      <CareerPickerModal
        open={Boolean(rolePickerMode)}
        onClose={() => setRolePickerMode(null)}
        title={
          rolePickerMode === 'importSkills'
            ? 'Import skills from any role'
            : 'Change field and job role'
        }
        description={
          rolePickerMode === 'importSkills'
            ? 'Pick any field and role to append its skills to your list (duplicates are skipped).'
            : 'Custom and completed skills are always kept. We will ask before removing anything.'
        }
        initialField={profile.field}
        initialRole={profile.job_role}
        onPick={handleCareerPicked}
      />

      <RoleChangeModal
        open={Boolean(mergePreview)}
        onClose={() => setMergePreview(null)}
        nextField={mergePreview?.nextField || ''}
        nextRole={mergePreview?.nextRole || ''}
        keptSkills={mergePreview?.keptSkills || []}
        skillsToAdd={mergePreview?.skillsToAdd || []}
        removableSkills={mergePreview?.removableSkills || []}
        onConfirm={async (payload) => {
          const res = await applyRoleChange(payload);
          if (res?.error) {
            pushToast({ title: 'Could not change role', description: res.error, tone: 'error' });
            return;
          }
          pushToast({
            title: 'Role updated',
            description: `${payload.jobRole || payload.field || 'Custom path'} saved safely.`,
            tone: 'success',
          });
        }}
      />
    </div>
  );
}
