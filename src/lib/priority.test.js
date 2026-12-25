import { describe, expect, it } from 'vitest';
import {
  buildDailyPlanSummary,
  buildPlan,
  classifyTasks,
  daysLeft,
  getSkillShare,
  score,
} from './priority.js';

function makeDateOffset(base, offsetDays) {
  const d = new Date(base);
  d.setDate(d.getDate() + offsetDays);
  d.setHours(18, 0, 0, 0);
  return d.toISOString();
}

describe('priority engine', () => {
  const now = new Date('2026-12-23T10:00:00');

  it('calculates exact worked example: A(3,3,4)=120, B(20,4,3)=60, C(10,2,2)=60', () => {
    const tasks = [
      { id: 'a', title: 'Maths exam', type: 'exam', due_at: makeDateOffset(now, 3), credits: 3, weakness: 4, done: false },
      { id: 'b', title: 'Programming exam', type: 'exam', due_at: makeDateOffset(now, 20), credits: 4, weakness: 3, done: false },
      { id: 'c', title: 'Networks assignment', type: 'assignment', due_at: makeDateOffset(now, 10), credits: 2, weakness: 2, done: false },
    ];

    expect(score(tasks[0], now)).toBeCloseTo(0.7679, 3);
    expect(score(tasks[1], now)).toBeCloseTo(0.4, 3);
    expect(score(tasks[2], now)).toBeCloseTo(0.3429, 3);

    const plan = buildPlan(tasks, 240, 'React', now);
    expect(plan.map((p) => ({ id: p.id, minutes: p.minutes }))).toEqual([
      { id: 'a', minutes: 120 },
      { id: 'b', minutes: 60 },
      { id: 'c', minutes: 60 },
    ]);
  });

  it('computes daysLeft using local calendar days', () => {
    expect(daysLeft(makeDateOffset(now, 0), now)).toBe(0);
    expect(daysLeft(makeDateOffset(now, 3), now)).toBe(3);
    expect(daysLeft(makeDateOffset(now, -2), now)).toBe(-2);
  });

  it('gives 0% skill share when deadline is <= 3 days, 20% when <= 14, 50% later, 100% if none', () => {
    expect(getSkillShare([], 'SQL', now)).toBe(1);
    expect(getSkillShare([{ due_at: makeDateOffset(now, 2) }], 'SQL', now)).toBe(0);
    expect(getSkillShare([{ due_at: makeDateOffset(now, 3) }], 'SQL', now)).toBe(0);
    expect(getSkillShare([{ due_at: makeDateOffset(now, 10) }], 'SQL', now)).toBe(0.2);
    expect(getSkillShare([{ due_at: makeDateOffset(now, 14) }], 'SQL', now)).toBe(0.2);
    expect(getSkillShare([{ due_at: makeDateOffset(now, 20) }], 'SQL', now)).toBe(0.5);
    expect(getSkillShare([{ due_at: makeDateOffset(now, 20) }], null, now)).toBe(0);
  });

  it('allocates 100% of free time to skill when there are no open deadlines', () => {
    const plan = buildPlan([], 120, 'Figma', now);
    expect(plan).toHaveLength(1);
    expect(plan[0].title).toBe('Skill: Figma');
    expect(plan[0].minutes).toBe(120);
  });

  it('allocates 20% to skill when nearest deadline is between 4 and 14 days', () => {
    const tasks = [
      { id: 't1', title: 'Essay', type: 'assignment', due_at: makeDateOffset(now, 10), credits: 3, weakness: 3, done: false },
    ];
    const plan = buildPlan(tasks, 150, 'Python', now);
    // 150 / 15 = 10 units -> 20% = 2 units (30m) skill, 8 units (120m) study
    expect(plan.find((p) => p.kind === 'skill')?.minutes).toBe(30);
    expect(plan.find((p) => p.id === 't1')?.minutes).toBe(120);
  });

  it('allocates 50% to skill when nearest deadline is more than 14 days away', () => {
    const tasks = [
      { id: 't1', title: 'Final Project', type: 'assignment', due_at: makeDateOffset(now, 25), credits: 4, weakness: 4, done: false },
    ];
    const plan = buildPlan(tasks, 180, 'Git', now);
    expect(plan.find((p) => p.kind === 'skill')?.minutes).toBe(90);
    expect(plan.find((p) => p.id === 't1')?.minutes).toBe(90);
  });

  it('excludes completed and overdue tasks from plan and places overdue separately', () => {
    const tasks = [
      { id: 'old', title: 'Past lab', type: 'assignment', due_at: makeDateOffset(now, -2), credits: 2, weakness: 3, done: false },
      { id: 'done', title: 'Finished quiz', type: 'exam', due_at: makeDateOffset(now, 1), credits: 4, weakness: 5, done: true },
      { id: 'open', title: 'Upcoming paper', type: 'assignment', due_at: makeDateOffset(now, 5), credits: 3, weakness: 3, done: false },
    ];

    const { overdue, open, dueSoon } = classifyTasks(tasks, now);
    expect(overdue.map((t) => t.id)).toEqual(['old']);
    expect(open.map((t) => t.id)).toEqual(['open']);
    expect(dueSoon).toHaveLength(0);

    const plan = buildPlan(tasks, 120, null, now);
    expect(plan.map((p) => p.id)).toEqual(['open']);
    expect(plan[0].minutes).toBe(120);
  });

  it('limits task recommendations to top 3 and gives each item a plain-language reason', () => {
    const tasks = Array.from({ length: 5 }, (_, i) => ({
      id: `t${i}`,
      title: `Task ${i}`,
      type: 'assignment',
      due_at: makeDateOffset(now, i + 1),
      credits: 3,
      weakness: 3,
      done: false,
    }));

    const summary = buildDailyPlanSummary(tasks, 180, 'React', now);
    expect(summary.items).toHaveLength(3);
    expect(summary.totalPlannedMinutes).toBe(180);
    expect(summary.items.every((i) => typeof i.reason === 'string' && i.reason.length > 0)).toBe(true);
  });

  it('caps importance at 1 even for 5 or 6 credit subjects', () => {
    const t4 = { due_at: makeDateOffset(now, 7), credits: 4, weakness: 3 };
    const t6 = { due_at: makeDateOffset(now, 7), credits: 6, weakness: 3 };
    expect(score(t6, now)).toBeCloseTo(score(t4, now), 6);
  });

  it('counts custom skill objects identically even with no job role and labels learning state', () => {
    const tasks = [
      { id: 't1', title: 'Case study', type: 'assignment', due_at: makeDateOffset(now, 10), credits: 3, weakness: 3, done: false },
    ];
    const customSkill = { name: 'Public speaking', source: 'custom', status: 'learning' };
    const plan = buildPlan(tasks, 150, customSkill, now);
    const skillItem = plan.find((p) => p.kind === 'skill');
    expect(skillItem?.title).toBe('Skill: Public speaking');
    expect(skillItem?.minutes).toBe(30);
    expect(skillItem?.reason).toContain('Currently learning');
  });

  it('allocates 0% skill share when no unfinished skill is passed', () => {
    const summary = buildDailyPlanSummary([], 120, null, now);
    expect(summary.skillShare).toBe(0);
    expect(summary.items).toHaveLength(0);
    expect(summary.skillShareReason).toContain('no unfinished skills');
  });
});
