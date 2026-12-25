import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Compass, Database, Download, Moon, Save, Sun, Trash2 } from 'lucide-react';
import { Badge, Button, Card, Input, Modal } from '../components/ui/index.js';
import { CareerPickerModal } from '../components/CareerPickerModal.jsx';
import { RoleChangeModal } from '../components/RoleChangeModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { planRoleChangeMerge } from '../lib/skills.js';
import { downloadJsonFile, formatMinutes } from '../lib/format.js';
import { downloadAllIcs } from '../lib/ics.js';

export function SettingsPage() {
  const { user, isLocalMode, signOut } = useAuth();
  const {
    profile,
    tasks,
    userSkills,
    updateProfile,
    applyRoleChange,
    exportAllData,
    deleteAllData,
    loadSampleData,
  } = useData();
  const { theme, setTheme } = useTheme();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(profile.name || '');
  const [freeMinutes, setFreeMinutes] = useState(profile.free_minutes ?? 180);
  const [saving, setSaving] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [mergePreview, setMergePreview] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setName(profile.name || '');
    setFreeMinutes(profile.free_minutes ?? 180);
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await updateProfile({
      name: name.trim(),
      free_minutes: Number(freeMinutes),
    });
    setSaving(false);
    if (res?.error) {
      pushToast({ title: 'Could not save settings', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: 'Settings saved',
      description: 'Your daily plan has been updated.',
      tone: 'success',
    });
  };

  const handleCareerPicked = ({ field, jobRole, skills }) => {
    const merge = planRoleChangeMerge(userSkills, skills);
    setMergePreview({ nextField: field, nextRole: jobRole, ...merge });
  };

  const handleExportJson = () => {
    const payload = exportAllData();
    downloadJsonFile(payload, `studypal-backup-${new Date().toISOString().slice(0, 10)}.json`);
    pushToast({ title: 'Data exported', description: 'JSON backup downloaded (includes user_skills).', tone: 'success' });
  };

  const handleDeleteAll = async () => {
    setDeleting(true);
    const res = await deleteAllData();
    setDeleting(false);
    setDeleteOpen(false);
    if (res?.error) {
      pushToast({ title: 'Could not delete data', description: res.error, tone: 'error' });
      return;
    }
    pushToast({ title: 'All study data deleted', description: 'Your account now starts fresh.', tone: 'info' });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage your profile, career path, daily study budget, appearance, and privacy controls.
        </p>
      </div>

      {/* Profile & Planning Preferences */}
      <Card>
        <form onSubmit={handleSave} className="space-y-5">
          <div className="border-b border-border pb-4">
            <h2 className="text-lg font-semibold text-ink">Profile &amp; daily plan</h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Signed in as <strong className="text-ink">{user?.email}</strong>
            </p>
          </div>

          <Input
            label="Display name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />

          <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface-subtle/40 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  {profile.field || 'No field selected'}
                </p>
                <p className="text-sm font-semibold text-ink">
                  {profile.job_role || 'No target role selected'}
                </p>
              </div>
            </div>
            <Button type="button" variant="secondary" size="sm" onClick={() => setPickerOpen(true)}>
              Change field / role
            </Button>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-surface-subtle/40 p-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="settings-free-minutes" className="text-sm font-medium text-ink">
                Daily free study time
              </label>
              <span className="tabular-nums text-sm font-bold text-primary">
                {formatMinutes(freeMinutes)}
              </span>
            </div>
            <input
              id="settings-free-minutes"
              type="range"
              min={0}
              max={960}
              step={15}
              value={freeMinutes}
              onChange={(e) => setFreeMinutes(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-primary"
            />
            <p className="text-xs text-ink-muted">
              Allocated in 15-minute blocks using largest-remainder rounding (0 to 16 hours).
            </p>
          </div>

          <div className="flex justify-end">
            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4" aria-hidden="true" />
              Save changes
            </Button>
          </div>
        </form>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink">Appearance</h2>
            <p className="mt-0.5 text-sm text-ink-secondary">
              Choose between calm light and low-glare dark themes.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-border bg-surface-subtle p-1">
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors cursor-pointer ${
                theme === 'light'
                  ? 'bg-surface text-ink shadow-[var(--shadow-xs)]'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-surface text-ink shadow-[var(--shadow-xs)]'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Moon className="h-4 w-4" aria-hidden="true" />
              Dark
            </button>
          </div>
        </div>
      </Card>

      {/* Data & Storage */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-primary" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold text-ink">Data &amp; privacy</h2>
              <p className="text-xs text-ink-secondary">
                Reminders are in-app alerts + downloadable <code className="font-mono">.ics</code> files (no push or email notifications).
              </p>
            </div>
          </div>
          <Badge variant={isLocalMode ? 'warning' : 'accent'}>
            {isLocalMode ? 'Local browser mode' : 'Supabase connected'}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary" size="sm" onClick={handleExportJson}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Export my data (JSON)
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              const ok = downloadAllIcs(tasks);
              pushToast({
                title: ok ? 'Calendar exported' : 'No open deadlines to export',
                tone: ok ? 'success' : 'info',
              });
            }}
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Export deadlines (.ics)
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={async () => {
              const res = await loadSampleData();
              if (!res?.error) {
                pushToast({
                  title: 'Sample data loaded',
                  description: 'You can delete it anytime below.',
                  tone: 'info',
                });
              }
            }}
          >
            Load sample data
          </Button>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-danger-border bg-danger-soft/40 p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-danger-text">Delete my data</p>
            <p className="text-xs text-ink-secondary">
              Permanently removes your subjects, deadlines, skills (user_skills), and study logs.
            </p>
          </div>
          <Button variant="dangerOutline" size="sm" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete all data
          </Button>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button
          variant="ghost"
          onClick={async () => {
            await signOut();
            navigate('/');
          }}
        >
          Log out of StudyPal
        </Button>
      </div>

      <CareerPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        title="Change field and job role"
        description="Custom and completed skills are always kept. We will ask before removing anything."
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

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete all your study data?"
        description="This action permanently removes all subjects, deadlines, skills, and logged minutes for your account."
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" loading={deleting} onClick={handleDeleteAll}>
              Yes, delete everything
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-secondary">
          Consider exporting a JSON backup first if you might want a copy of your semester history later.
        </p>
      </Modal>
    </div>
  );
}
