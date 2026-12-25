const MS_PER_DAY = 86_400_000;
const BLOCK_MINUTES = 15;

/**
 * Whole calendar days between local midnight of `now` and local midnight of `due`.
 * Positive = future, 0 = today, negative = overdue.
 */
export function daysLeft(due, now = new Date()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const target = new Date(due);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - start.getTime()) / MS_PER_DAY);
}

/**
 * Clamp a number between min and max.
 */
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Compute individual normalized factor breakdown (0..1) and weighted score.
 * Formula: score = 0.5 * urgency + 0.3 * importance + 0.2 * weakness
 * - urgency    = clamp((14 - daysLeft) / 14, 0, 1)
 * - importance = min(1, credits / 4)
 * - weakness   = clamp((weakness - 1) / 4, 0, 1)
 */
export function scoreBreakdown(task, now = new Date()) {
  const d = daysLeft(task.due_at, now);
  const credits = Number(task.credits) || 1;
  const rating = Number(task.weakness) || 1;

  const urgency = clamp((14 - d) / 14, 0, 1);
  const importance = clamp(credits / 4, 0, 1);
  const weakness = clamp((rating - 1) / 4, 0, 1);
  const total = 0.5 * urgency + 0.3 * importance + 0.2 * weakness;

  return { daysLeft: d, urgency, importance, weakness, score: total };
}

export function score(task, now = new Date()) {
  return scoreBreakdown(task, now).score;
}

/**
 * Determine the skill share of free daily study time based on nearest open deadline.
 * - No unfinished skill available: 0
 * - No open (non-overdue) deadlines: 1
 * - Nearest <= 3 days: 0
 * - Nearest <= 14 days: 0.2
 * - Otherwise: 0.5
 */
export function getSkillShare(openTasks, skill, now = new Date()) {
  if (!skill) return 0;
  if (!openTasks || openTasks.length === 0) return 1;
  const nearest = Math.min(...openTasks.map((t) => daysLeft(t.due_at, now)));
  if (nearest <= 3) return 0;
  if (nearest <= 14) return 0.2;
  return 0.5;
}

/**
 * Plain-language explanation for why a task earned its place in today's plan.
 */
export function explainTask(task, now = new Date()) {
  const d = daysLeft(task.due_at, now);
  const credits = Number(task.credits) || 1;
  const rating = Number(task.weakness) || 1;

  let dueLabel = 'Due today';
  if (d === 1) dueLabel = 'Due tomorrow';
  else if (d > 1) dueLabel = `Due in ${d} days`;
  else if (d === -1) dueLabel = 'Overdue by 1 day';
  else if (d < -1) dueLabel = `Overdue by ${Math.abs(d)} days`;

  const creditLabel = `${credits} ${credits === 1 ? 'credit' : 'credits'}`;
  const parts = [dueLabel, creditLabel];

  if (rating >= 4) parts.push('needs extra practice');
  else if (rating === 3) parts.push('moderate difficulty');
  else parts.push('comfortable topic');

  return parts.join(' · ');
}

/**
 * Return urgency metadata (never color-only: includes label & level).
 */
export function getUrgencyMeta(due, done = false, now = new Date()) {
  if (done) {
    return { level: 'done', label: 'Completed', days: daysLeft(due, now) };
  }
  const d = daysLeft(due, now);
  if (d < 0) {
    return {
      level: 'overdue',
      label: d === -1 ? 'Overdue 1d' : `Overdue ${Math.abs(d)}d`,
      days: d,
    };
  }
  if (d === 0) return { level: 'critical', label: 'Due today', days: d };
  if (d === 1) return { level: 'urgent', label: 'Due tomorrow', days: d };
  if (d <= 3) return { level: 'soon', label: `Due in ${d} days`, days: d };
  if (d <= 14) return { level: 'upcoming', label: `In ${d} days`, days: d };
  return { level: 'later', label: `In ${d} days`, days: d };
}

/**
 * Split tasks into overdue, dueSoon (0..3 days), and open (0+ days).
 */
export function classifyTasks(tasks = [], now = new Date()) {
  const overdue = [];
  const open = [];
  const dueSoon = [];

  for (const task of tasks) {
    if (task.done) continue;
    const d = daysLeft(task.due_at, now);
    if (d < 0) {
      overdue.push({ ...task, daysLeft: d, score: score(task, now) });
    } else {
      const enriched = { ...task, daysLeft: d, score: score(task, now) };
      open.push(enriched);
      if (d <= 3) dueSoon.push(enriched);
    }
  }

  overdue.sort((a, b) => a.daysLeft - b.daysLeft);
  dueSoon.sort((a, b) => a.daysLeft - b.daysLeft || b.score - a.score);
  open.sort((a, b) => b.score - a.score);

  return { overdue, open, dueSoon };
}

/**
 * Build today's ranked study plan in 15-minute blocks using largest-remainder rounding.
 * Excludes done tasks and overdue tasks (show overdue separately).
 */
export function buildPlan(tasks = [], freeMinutes = 180, skill = null, now = new Date()) {
  const safeMinutes = Math.max(0, Math.min(960, Number(freeMinutes) || 0));
  const open = tasks.filter((t) => !t.done && daysLeft(t.due_at, now) >= 0);

  const units = Math.floor(safeMinutes / BLOCK_MINUTES);
  if (units === 0) return [];

  const share = getSkillShare(open, skill, now);
  const skillUnits = Math.round(units * share);
  const studyUnits = units - skillUnits;

  const ranked = open
    .map((t) => {
      const breakdown = scoreBreakdown(t, now);
      return { ...t, ...breakdown };
    })
    .sort((a, b) => b.score - a.score || a.daysLeft - b.daysLeft)
    .slice(0, 3);

  const plan = [];

  if (ranked.length > 0 && studyUnits > 0) {
    const totalScore = ranked.reduce((sum, t) => sum + t.score, 0);
    const raw = ranked.map((t) =>
      totalScore > 0 ? (studyUnits * t.score) / totalScore : studyUnits / ranked.length
    );
    const given = raw.map(Math.floor);
    let remainder = studyUnits - given.reduce((sum, n) => sum + n, 0);

    raw
      .map((val, idx) => ({ rem: val - given[idx], idx }))
      .sort((a, b) => b.rem - a.rem || a.idx - b.idx)
      .forEach(({ idx }) => {
        if (remainder > 0) {
          given[idx] += 1;
          remainder -= 1;
        }
      });

    ranked.forEach((task, idx) => {
      const minutes = given[idx] * BLOCK_MINUTES;
      if (minutes > 0) {
        plan.push({
          id: task.id,
          taskId: task.id,
          subjectId: task.subject_id || null,
          subjectName: task.subject_name || '',
          kind: task.type || 'assignment',
          title: task.title,
          minutes,
          score: Number(task.score.toFixed(2)),
          rawScore: task.score,
          daysLeft: task.daysLeft,
          credits: Number(task.credits) || 1,
          weakness: Number(task.weakness) || 1,
          breakdown: {
            urgency: task.urgency,
            importance: task.importance,
            weakness: task.weakness,
          },
          reason: explainTask(task, now),
        });
      }
    });
  }

  const skillObj =
    skill && typeof skill === 'object'
      ? { name: skill.name, status: skill.status || 'todo', source: skill.source || 'catalog' }
      : skill
      ? { name: String(skill), status: 'todo', source: 'catalog' }
      : null;
  const skillName = skillObj?.name || null;

  if (skillName && skillUnits > 0) {
    const statusLabel =
      skillObj.status === 'learning' ? 'Currently learning' : 'Next skill to learn';
    const sourceLabel =
      skillObj.source === 'custom' ? 'from your custom skill list' : 'for your skill plan';
    plan.push({
      id: `skill:${skillName}`,
      taskId: null,
      subjectId: null,
      subjectName: skillObj.source === 'custom' ? 'Custom skill' : 'Career skill',
      kind: 'skill',
      title: `Skill: ${skillName}`,
      minutes: skillUnits * BLOCK_MINUTES,
      score: null,
      rawScore: null,
      daysLeft: null,
      credits: null,
      weakness: null,
      breakdown: null,
      reason:
        open.length === 0
          ? `No open deadlines — full focus on ${sourceLabel}`
          : `${statusLabel} ${sourceLabel}`,
    });
  }

  return plan;
}

/**
 * Convenience helper returning full plan metadata alongside ranked items.
 */
export function buildDailyPlanSummary(tasks = [], freeMinutes = 180, skill = null, now = new Date()) {
  const { overdue, open, dueSoon } = classifyTasks(tasks, now);
  const hasSkill = Boolean(skill && (typeof skill === 'string' ? skill.trim() : skill.name?.trim()));
  const share = getSkillShare(open, hasSkill ? skill : null, now);
  const items = buildPlan(tasks, freeMinutes, hasSkill ? skill : null, now);
  const totalPlannedMinutes = items.reduce((sum, item) => sum + item.minutes, 0);
  const skillMinutes = items
    .filter((i) => i.kind === 'skill')
    .reduce((sum, i) => sum + i.minutes, 0);

  let skillShareReason = '0% skill time — no unfinished skills in your list.';
  if (hasSkill) {
    if (open.length === 0) skillShareReason = '100% skill time — no open deadlines.';
    else if (share === 0) skillShareReason = '0% skill time — a deadline is within 3 days.';
    else if (share === 0.2) skillShareReason = '20% skill time — nearest deadline is within 14 days.';
    else skillShareReason = '50% skill time — nearest deadline is more than 14 days away.';
  }

  return {
    items,
    overdue,
    dueSoon,
    openCount: open.length,
    skillShare: share,
    skillShareReason,
    totalPlannedMinutes,
    skillMinutes,
    focusTask: items.find((i) => i.kind !== 'skill') || items[0] || null,
  };
}
