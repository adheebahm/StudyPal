import { LEGACY_ROLE_TO_FIELD, findRoleByNameOrId } from '../data/careers.js';

/**
 * Normalize a skill name for case-insensitive uniqueness checks.
 */
export function normalizeSkillName(name = '') {
  return String(name).trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Validate a proposed skill name against an existing list of user skills.
 * Optionally exclude an item id when editing.
 */
export function validateSkillName(name, existingSkills = [], excludeId = null) {
  const cleaned = String(name || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return { valid: false, error: 'Enter a skill name.' };
  }
  if (cleaned.length > 100) {
    return { valid: false, error: 'Keep skill names under 100 characters.' };
  }
  const key = normalizeSkillName(cleaned);
  const duplicate = existingSkills.some(
    (s) => s.id !== excludeId && normalizeSkillName(s.name) === key
  );
  if (duplicate) {
    return { valid: false, error: 'This skill is already in your list.' };
  }
  return { valid: true, value: cleaned, error: null };
}

/**
 * Sort skills deterministically by position (then created order/name).
 */
export function sortUserSkills(userSkills = []) {
  return [...userSkills].sort((a, b) => {
    const posA = Number.isFinite(a.position) ? a.position : 0;
    const posB = Number.isFinite(b.position) ? b.position : 0;
    if (posA !== posB) return posA - posB;
    return String(a.name || '').localeCompare(String(b.name || ''));
  });
}

/**
 * Daily plan recommendation rule:
 * 1. First skill marked 'learning' (by position)
 * 2. Otherwise first skill marked 'todo' (by position)
 * 3. Otherwise null (no unfinished skills)
 * Custom skills count the exact same as catalog skills, even with no job role.
 */
export function getRecommendedUserSkill(userSkills = []) {
  const sorted = sortUserSkills(userSkills);
  const learning = sorted.find((s) => s.status === 'learning');
  if (learning) return learning;
  const todo = sorted.find((s) => s.status === 'todo');
  return todo || null;
}

/**
 * Completion statistics across all of the user's skills (catalog + custom).
 */
export function getUserSkillCompletion(userSkills = []) {
  const total = userSkills.length;
  if (total === 0) return { completed: 0, learning: 0, todo: 0, total: 0, percent: 0 };
  const completed = userSkills.filter((s) => s.status === 'done').length;
  const learning = userSkills.filter((s) => s.status === 'learning').length;
  const todo = userSkills.filter((s) => s.status === 'todo').length;
  return {
    completed,
    learning,
    todo,
    total,
    percent: Math.round((completed / total) * 100),
  };
}

/**
 * Plan a safe role change merge without mutating existing skills.
 * - Keeps all custom skills (any status)
 * - Keeps all completed ('done') skills (any source)
 * - Keeps existing unfinished catalog skills that also exist in the new role
 * - Flags unfinished catalog skills NOT in the new role as optional removals (never removed silently)
 * - Lists new catalog skills to add (deduplicated case-insensitively)
 */
export function planRoleChangeMerge(existingSkills = [], newCatalogSkills = []) {
  const existingSorted = sortUserSkills(existingSkills);
  const existingKeys = new Set(existingSorted.map((s) => normalizeSkillName(s.name)));
  const newKeys = new Set(newCatalogSkills.map((s) => normalizeSkillName(s.name)));

  const skillsToAdd = [];
  const seenNew = new Set();
  for (const s of newCatalogSkills) {
    const key = normalizeSkillName(s.name);
    if (!key || existingKeys.has(key) || seenNew.has(key)) continue;
    seenNew.add(key);
    skillsToAdd.push({
      name: String(s.name).trim(),
      source: 'catalog',
      status: 'todo',
    });
  }

  const removableSkills = existingSorted.filter(
    (s) =>
      s.source === 'catalog' &&
      s.status !== 'done' &&
      !newKeys.has(normalizeSkillName(s.name))
  );

  const keptSkills = existingSorted.filter(
    (s) =>
      s.source === 'custom' ||
      s.status === 'done' ||
      newKeys.has(normalizeSkillName(s.name))
  );

  return { keptSkills, skillsToAdd, removableSkills };
}

/**
 * Reorder a skill up or down and reassign contiguous 0..N-1 positions.
 */
export function reorderSkillList(userSkills = [], skillId, direction) {
  const sorted = sortUserSkills(userSkills);
  const idx = sorted.findIndex((s) => s.id === skillId);
  if (idx === -1) return sorted;
  const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= sorted.length) return sorted;

  const copy = [...sorted];
  const [moved] = copy.splice(idx, 1);
  copy.splice(swapIdx, 0, moved);
  return copy.map((s, position) => ({ ...s, position }));
}

/**
 * Migrate legacy local store shape ({ profile, completedSkills }) to userSkills.
 * Preserves every ticked skill as 'done' with source 'catalog' and backfills field
 * for the 4 legacy roles if field is missing.
 */
export function migrateLegacyLocalData(parsed = {}, makeId = (i) => `migrated-${i}`) {
  const profile = { ...(parsed.profile || {}) };
  if (!profile.field && profile.job_role && LEGACY_ROLE_TO_FIELD[profile.job_role]) {
    profile.field = LEGACY_ROLE_TO_FIELD[profile.job_role];
  }

  if (Array.isArray(parsed.userSkills)) {
    return {
      profile,
      userSkills: sortUserSkills(parsed.userSkills),
      migrated: false,
    };
  }

  const legacyTicks = Array.isArray(parsed.completedSkills) ? parsed.completedSkills : [];
  const seen = new Set();
  const userSkills = [];

  legacyTicks.forEach((rawName, idx) => {
    const key = normalizeSkillName(rawName);
    if (!key || seen.has(key)) return;
    seen.add(key);
    userSkills.push({
      id: makeId(idx),
      name: String(rawName).trim(),
      source: 'catalog',
      status: 'done',
      position: userSkills.length,
      created_at: new Date().toISOString(),
    });
  });

  return { profile, userSkills, migrated: true };
}

/**
 * Return any catalog skills from the user's current role that are missing from userSkills.
 */
export function getMissingSkillsForRole(jobRole, fieldName, userSkills = []) {
  const match = findRoleByNameOrId(jobRole, fieldName);
  if (!match) return [];
  const existingKeys = new Set(userSkills.map((s) => normalizeSkillName(s.name)));
  return match.role.skills.filter((s) => !existingKeys.has(normalizeSkillName(s.name)));
}
