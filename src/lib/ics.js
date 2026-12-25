function toIcsTimestamp(dateInput) {
  return new Date(dateInput).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function escapeIcsText(value = '') {
  return String(value)
    .replace(/([\\;,])/g, '\\$1')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function makeSlug(title = 'reminder') {
  return String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'reminder';
}

function buildEventLines(task) {
  const start = new Date(task.due_at);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const typeLabel = task.type === 'exam' ? 'Exam' : 'Assignment';
  const subjectPart = task.subject_name ? ` (${task.subject_name})` : '';
  const summary = escapeIcsText(`${typeLabel}: ${task.title}${subjectPart}`);
  const description = escapeIcsText(
    `StudyPal deadline reminder — ${typeLabel}${subjectPart}. Check your calendar app's default alert settings.`
  );

  return [
    'BEGIN:VEVENT',
    `UID:${task.id}@studypal.app`,
    `DTSTAMP:${toIcsTimestamp(new Date())}`,
    `DTSTART:${toIcsTimestamp(start)}`,
    `DTEND:${toIcsTimestamp(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    'BEGIN:VALARM',
    'TRIGGER:-P3D',
    'ACTION:DISPLAY',
    `DESCRIPTION:3 days left: ${escapeIcsText(task.title)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:Due tomorrow: ${escapeIcsText(task.title)}`,
    'END:VALARM',
    'END:VEVENT',
  ];
}

export function buildIcsCalendar(tasks) {
  const list = Array.isArray(tasks) ? tasks : [tasks];
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//StudyPal//Study Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...list.flatMap(buildEventLines),
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

function triggerDownload(content, filename) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadIcs(task) {
  if (!task || !task.due_at) return false;
  const content = buildIcsCalendar([task]);
  triggerDownload(content, `studypal-${makeSlug(task.title)}.ics`);
  return true;
}

export function downloadAllIcs(tasks) {
  const valid = (tasks || []).filter((t) => t && t.due_at && !t.done);
  if (valid.length === 0) return false;
  const content = buildIcsCalendar(valid);
  triggerDownload(content, 'studypal-deadlines.ics');
  return true;
}
