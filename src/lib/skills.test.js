import { describe, expect, it } from 'vitest';
import {
  CAREER_FIELDS,
  findRoleByNameOrId,
  getAllCatalogRoles,
  searchFields,
  searchRolesInField,
} from '../data/careers.js';
import {
  getRecommendedUserSkill,
  getUserSkillCompletion,
  migrateLegacyLocalData,
  planRoleChangeMerge,
  reorderSkillList,
  validateSkillName,
} from './skills.js';

describe('career catalog', () => {
  it('contains all 16 required fields with 8 to 12 roles each and 6 to 10 skills per role', () => {
    expect(CAREER_FIELDS).toHaveLength(16);
    const seenFieldIds = new Set();
    const seenRoleIds = new Set();

    for (const field of CAREER_FIELDS) {
      expect(seenFieldIds.has(field.id)).toBe(false);
      seenFieldIds.add(field.id);
      expect(field.roles.length).toBeGreaterThanOrEqual(8);
      expect(field.roles.length).toBeLessThanOrEqual(12);

      for (const role of field.roles) {
        expect(seenRoleIds.has(role.id)).toBe(false);
        seenRoleIds.add(role.id);
        expect(role.description.length).toBeGreaterThan(10);
        expect(role.skills.length).toBeGreaterThanOrEqual(6);
        expect(role.skills.length).toBeLessThanOrEqual(10);
      }
    }
    expect(getAllCatalogRoles().length).toBeGreaterThanOrEqual(140);
  });

  it('supports searching fields and roles cleanly', () => {
    expect(searchFields('finance').some((f) => f.id === 'finance')).toBe(true);
    expect(searchFields('slmc').some((f) => f.id === 'health')).toBe(false); // searches names/desc/roles
    const itField = CAREER_FIELDS.find((f) => f.id === 'it-cs');
    expect(searchRolesInField(itField, 'cyber').some((r) => r.id === 'cybersecurity-analyst')).toBe(true);
    expect(findRoleByNameOrId('Web developer')?.role.id).toBe('web-developer');
  });
});

describe('user_skills helpers', () => {
  it('recommends first "learning" skill before any "todo" skill regardless of position', () => {
    const skills = [
      { id: '1', name: 'HTML', source: 'catalog', status: 'done', position: 0 },
      { id: '2', name: 'CSS', source: 'catalog', status: 'todo', position: 1 },
      { id: '3', name: 'Git', source: 'custom', status: 'learning', position: 2 },
      { id: '4', name: 'React', source: 'catalog', status: 'learning', position: 3 },
    ];
    expect(getRecommendedUserSkill(skills)?.name).toBe('Git');
  });

  it('falls back to first "todo" skill by position when nothing is "learning"', () => {
    const skills = [
      { id: '1', name: 'HTML', source: 'catalog', status: 'done', position: 0 },
      { id: '2', name: 'Custom Talk', source: 'custom', status: 'todo', position: 2 },
      { id: '3', name: 'SQL', source: 'catalog', status: 'todo', position: 1 },
    ];
    expect(getRecommendedUserSkill(skills)?.name).toBe('SQL');
  });

  it('returns null when every skill is done or list is empty', () => {
    expect(getRecommendedUserSkill([])).toBeNull();
    expect(
      getRecommendedUserSkill([
        { id: '1', name: 'SQL', source: 'catalog', status: 'done', position: 0 },
      ])
    ).toBeNull();
  });

  it('blocks empty names and case-insensitive duplicates', () => {
    const existing = [{ id: '1', name: 'Python', source: 'custom', status: 'todo', position: 0 }];
    expect(validateSkillName('   ', existing).valid).toBe(false);
    expect(validateSkillName('python', existing).valid).toBe(false);
    expect(validateSkillName('  PYTHON ', existing).valid).toBe(false);
    expect(validateSkillName('Python', existing, '1').valid).toBe(true); // editing self allowed
    expect(validateSkillName('SQL', existing).valid).toBe(true);
  });

  it('safely merges role changes: keeps custom & done, skips duplicates, flags old unfinished catalog skills', () => {
    const existing = [
      { id: '1', name: 'HTML and CSS', source: 'catalog', status: 'done', position: 0 },
      { id: '2', name: 'Public speaking', source: 'custom', status: 'todo', position: 1 },
      { id: '3', name: 'React', source: 'catalog', status: 'todo', position: 2 },
      { id: '4', name: 'SQL', source: 'catalog', status: 'learning', position: 3 },
    ];
    const nextCatalog = [
      { name: 'Spreadsheets' },
      { name: 'sql' }, // duplicate case-insensitive of existing learning skill
      { name: 'Statistics' },
    ];

    const merge = planRoleChangeMerge(existing, nextCatalog);
    expect(merge.keptSkills.map((s) => s.name)).toEqual([
      'HTML and CSS',
      'Public speaking',
      'SQL',
    ]);
    expect(merge.removableSkills.map((s) => s.name)).toEqual(['React']);
    expect(merge.skillsToAdd.map((s) => s.name)).toEqual(['Spreadsheets', 'Statistics']);
  });

  it('reorders skills deterministically and normalizes positions', () => {
    const list = [
      { id: 'a', name: 'A', position: 0 },
      { id: 'b', name: 'B', position: 1 },
      { id: 'c', name: 'C', position: 2 },
    ];
    const movedUp = reorderSkillList(list, 'c', 'up');
    expect(movedUp.map((s) => s.id)).toEqual(['a', 'c', 'b']);
    expect(movedUp.map((s) => s.position)).toEqual([0, 1, 2]);
  });

  it('migrates legacy completedSkills into userSkills and backfills field for legacy roles', () => {
    const legacy = {
      profile: { name: 'Alice', job_role: 'Web developer', free_minutes: 180 },
      completedSkills: ['HTML and CSS', 'JavaScript', 'javascript'],
    };
    let counter = 0;
    const result = migrateLegacyLocalData(legacy, () => `m-${counter++}`);
    expect(result.migrated).toBe(true);
    expect(result.profile.field).toBe('Information Technology and Computer Science');
    expect(result.userSkills).toHaveLength(2);
    expect(result.userSkills.every((s) => s.status === 'done' && s.source === 'catalog')).toBe(true);
  });

  it('computes completion stats cleanly', () => {
    const stats = getUserSkillCompletion([
      { id: '1', status: 'done' },
      { id: '2', status: 'learning' },
      { id: '3', status: 'todo' },
      { id: '4', status: 'done' },
    ]);
    expect(stats).toEqual({ completed: 2, learning: 1, todo: 1, total: 4, percent: 50 });
  });
});
