import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Plus, Trash2 } from 'lucide-react';
import { Button, Card, Input, Select, StudyPalLogo } from '../components/ui/index.js';
import { CareerPickerFlow } from '../components/CareerPickerModal.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatMinutes } from '../lib/format.js';

export function OnboardingPage() {
  const { profile, subjects, addSubject, deleteSubject, updateProfile, importCatalogSkills, loadSampleData } = useData();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 Subjects | 2 Field/Role/Skills | 3 Free hours
  const [subName, setSubName] = useState('');
  const [subCredits, setSubCredits] = useState(3);
  const [subWeakness, setSubWeakness] = useState(3);
  const [subError, setSubError] = useState('');
  const [careerDraft, setCareerDraft] = useState({
    field: profile.field || '',
    jobRole: profile.job_role || '',
    skills: [],
  });
  const [freeMinutes, setFreeMinutes] = useState(profile.free_minutes || 180);
  const [saving, setSaving] = useState(false);

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!subName.trim()) {
      setSubError('Enter a subject name first.');
      return;
    }
    setSubError('');
    const res = await addSubject({ name: subName, credits: subCredits, weakness: subWeakness });
    if (res?.error) {
      setSubError(res.error);
      return;
    }
    setSubName('');
    setSubCredits(3);
    setSubWeakness(3);
  };

  const handleFinish = async () => {
    setSaving(true);
    const profRes = await updateProfile({
      field: careerDraft.field || '',
      job_role: careerDraft.jobRole || '',
      free_minutes: Number(freeMinutes),
      onboarding_completed: true,
    });
    if (profRes?.error) {
      setSaving(false);
      pushToast({ title: 'Could not save setup', description: profRes.error, tone: 'error' });
      return;
    }
    if (careerDraft.skills.length > 0) {
      const skillRes = await importCatalogSkills(careerDraft.skills);
      if (skillRes?.error) {
        setSaving(false);
        pushToast({ title: 'Could not save skills', description: skillRes.error, tone: 'error' });
        return;
      }
    }
    setSaving(false);
    pushToast({
      title: 'StudyPal is ready',
      description: 'Add your first deadline to build today’s plan.',
      tone: 'success',
    });
    navigate('/app');
  };

  const handleUseSample = async () => {
    setSaving(true);
    const res = await loadSampleData();
    setSaving(false);
    if (res?.error) {
      pushToast({ title: 'Could not load sample data', description: res.error, tone: 'error' });
      return;
    }
    pushToast({
      title: 'Sample dataset loaded',
      description: 'Explore StudyPal with sample subjects and tasks.',
      tone: 'info',
    });
    navigate('/app');
  };

  return (
    <main className="min-h-dvh bg-bg px-4 py-8 text-ink sm:px-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StudyPalLogo />
          <Button variant="ghost" size="sm" onClick={handleUseSample} disabled={saving}>
            Load sample data instead
          </Button>
        </div>

        {/* Step progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-ink-secondary">
            <span>Step {step} of 3</span>
            <span>
              {step === 1 ? 'Subjects' : step === 2 ? 'Field, role & skills' : 'Daily free time'}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={false}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </div>
        </div>

        <Card padding="p-6 sm:p-8">
          {step === 1 ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-ink">Add your current subjects</h1>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Credits represent course importance (30%) and your difficulty rating helps focus on weaker subjects (20%).
                </p>
              </div>

              <form
                onSubmit={handleAddSubject}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface-subtle/50 p-4 sm:grid-cols-12"
                noValidate
              >
                <div className="sm:col-span-5">
                  <Input
                    label="Subject name"
                    placeholder="e.g., Linear Algebra"
                    value={subName}
                    onChange={(e) => {
                      setSubName(e.target.value);
                      if (subError) setSubError('');
                    }}
                    error={subError}
                  />
                </div>
                <div className="sm:col-span-3">
                  <Select
                    label="Credits"
                    value={subCredits}
                    onChange={(e) => setSubCredits(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6].map((c) => (
                      <option key={c} value={c}>
                        {c} cr
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Select
                    label="Difficulty"
                    value={subWeakness}
                    onChange={(e) => setSubWeakness(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map((w) => (
                      <option key={w} value={w}>
                        {w}/5
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="flex items-end sm:col-span-2">
                  <Button type="submit" className="w-full" aria-label="Add subject">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add
                  </Button>
                </div>
              </form>

              <div className="space-y-2">
                {subjects.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border-strong px-4 py-6 text-center text-sm text-ink-muted">
                    No subjects added yet. Add at least one above, or continue and add them later.
                  </p>
                ) : (
                  subjects.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{sub.name}</p>
                        <p className="text-xs text-ink-secondary">
                          {sub.credits} {sub.credits === 1 ? 'credit' : 'credits'} · difficulty{' '}
                          {sub.weakness}/5
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteSubject(sub.id)}
                        aria-label={`Remove ${sub.name}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-danger-soft hover:text-danger-text transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="flex justify-end border-t border-border pt-5">
                <Button onClick={() => setStep(2)}>
                  Next: Career &amp; skills
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-bold text-ink">Choose your field, role &amp; skills</h1>
                <p className="mt-1 text-sm text-ink-secondary">
                  Search 16 fields and 148 job roles, enter a custom path, or skip for now.
                </p>
              </div>

              <CareerPickerFlow
                initialField={careerDraft.field}
                initialRole={careerDraft.jobRole}
                reviewMode="onboarding"
                allowSkip
                submitLabel="Next: Free hours"
                onBack={() => setStep(1)}
                onSkip={() => {
                  setCareerDraft({ field: '', jobRole: '', skills: [] });
                  setStep(3);
                }}
                onComplete={({ field, jobRole, skills }) => {
                  setCareerDraft({ field, jobRole, skills });
                  setStep(3);
                }}
              />
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-ink">How much time can you study daily?</h1>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Outside of lectures, choose a realistic daily window. StudyPal splits it into 15-minute blocks.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface-subtle/50 p-6 text-center">
                <p className="tabular-nums text-4xl font-bold text-primary">
                  {formatMinutes(freeMinutes)}
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  {Math.floor(freeMinutes / 15)} study blocks per day
                </p>
                <label htmlFor="onboarding-minutes" className="sr-only">
                  Daily free study minutes
                </label>
                <input
                  id="onboarding-minutes"
                  type="range"
                  min={30}
                  max={480}
                  step={15}
                  value={freeMinutes}
                  onChange={(e) => setFreeMinutes(Number(e.target.value))}
                  className="mt-6 h-2 w-full cursor-pointer accent-primary"
                />
                <div className="mt-2 flex justify-between text-xs text-ink-muted tabular-nums">
                  <span>30 min</span>
                  <span>4h</span>
                  <span>8h</span>
                </div>
              </div>

              <div className="rounded-2xl border border-accent-border bg-accent-soft/50 p-4 text-sm text-ink-secondary">
                <p className="font-semibold text-ink">How skill time adjusts automatically:</p>
                <ul className="mt-2 space-y-1 text-xs">
                  <li>
                    • No unfinished skills → <strong>0%</strong> skill time
                  </li>
                  <li>
                    • Deadline within 3 days → <strong>0%</strong> skill time (focus on exams/assignments)
                  </li>
                  <li>
                    • Nearest deadline 4–14 days away → <strong>20%</strong> skill time
                  </li>
                  <li>
                    • Nearest deadline 15+ days away → <strong>50%</strong> skill time
                  </li>
                  <li>
                    • No open deadlines → <strong>100%</strong> skill time
                    {careerDraft.jobRole ? ` for ${careerDraft.jobRole}` : ''}
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
                <Button variant="secondary" onClick={() => setStep(2)}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </Button>
                <Button loading={saving} onClick={handleFinish}>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Finish &amp; open dashboard
                </Button>
              </div>
            </div>
          ) : null}
        </Card>
      </div>
    </main>
  );
}
