import React, { useEffect, useState } from 'react';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';
import { Button, Modal, ProgressRing } from './ui/index.js';

export function StudyTimerModal({ open, item, onClose, onLogMinutes }) {
  const targetMinutes = Math.max(15, Math.min(120, item?.minutes || 30));
  const totalSeconds = targetMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setSecondsLeft(totalSeconds);
      setRunning(false);
    }
  }, [open, totalSeconds]);

  useEffect(() => {
    if (!running || !open) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, open]);

  const elapsedSeconds = totalSeconds - secondsLeft;
  const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
  const progressPct = totalSeconds > 0 ? Math.round((elapsedSeconds / totalSeconds) * 100) : 0;

  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsDisplay = String(secondsLeft % 60).padStart(2, '0');

  const handleSave = async (minutesToLog) => {
    setSaving(true);
    await onLogMinutes({
      task_id: item?.taskId || null,
      subject_id: item?.subjectId || null,
      minutes: minutesToLog,
      note: item?.title || 'Study session',
    });
    setSaving(false);
    setRunning(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        setRunning(false);
        onClose();
      }}
      title={item?.title || 'Focus session'}
      description={item?.reason || 'Track your real study minutes to update your dashboard insights.'}
      size="sm"
      footer={
        <>
          <Button
            variant="secondary"
            onClick={() => {
              setRunning(false);
              onClose();
            }}
          >
            Close
          </Button>
          <Button
            variant="accent"
            loading={saving}
            onClick={() => handleSave(elapsedSeconds >= 30 ? elapsedMinutes : targetMinutes)}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            {elapsedSeconds >= 30 ? `Log ${elapsedMinutes} min` : `Log ${targetMinutes} min`}
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-6 py-4">
        <ProgressRing
          value={progressPct}
          size={172}
          strokeWidth={12}
          tone={item?.kind === 'skill' ? 'accent' : 'primary'}
          label="session progress"
        />

        <div className="text-center">
          <p className="tabular-nums text-5xl font-bold tracking-tight text-ink">
            {minsDisplay}:{secsDisplay}
          </p>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {secondsLeft === 0
              ? 'Block complete — great focus!'
              : running
              ? 'Timer running. Stay with this one task.'
              : `Planned block: ${targetMinutes} minutes`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="lg"
            variant={running ? 'secondary' : 'primary'}
            onClick={() => setRunning((r) => !r)}
            disabled={secondsLeft === 0}
          >
            {running ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
            {running ? 'Pause' : secondsLeft === totalSeconds ? 'Start timer' : 'Resume'}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Reset timer"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(totalSeconds);
            }}
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Modal>
  );
}
