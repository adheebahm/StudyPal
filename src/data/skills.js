// Compatibility re-exports backed by the 16-field catalog in src/data/careers.js
// and pure user_skills helpers in src/lib/skills.js.
import { CAREER_FIELDS, LEGACY_ROLE_TO_FIELD, findRoleByNameOrId, getAllCatalogRoles } from './careers.js';
import { getRecommendedUserSkill, getUserSkillCompletion } from '../lib/skills.js';

export const JOB_ROLES = getAllCatalogRoles().map(({ role }) => role.name);
export const SKILL_ROADMAPS = Object.fromEntries(
  getAllCatalogRoles().map(({ field, role }) => [
    role.name,
    {
      id: role.id,
      fieldId: field.id,
      fieldName: field.name,
      summary: role.description,
      skills: role.skills,
    },
  ])
);

export function getSkillsForRole(jobRole, fieldValue = null) {
  const match = findRoleByNameOrId(jobRole, fieldValue);
  return match ? match.role.skills : [];
}

export function getRecommendedSkill(jobRole, completedSkills = []) {
  const skills = getSkillsForRole(jobRole);
  if (skills.length === 0) return null;
  const doneSet = new Set(completedSkills);
  const next = skills.find((s) => !doneSet.has(s.name));
  return next ? next.name : null;
}

export function getSkillCompletion(jobRole, completedSkills = []) {
  const skills = getSkillsForRole(jobRole);
  if (skills.length === 0) return { completed: 0, total: 0, percent: 0 };
  const doneSet = new Set(completedSkills);
  const completed = skills.filter((s) => doneSet.has(s.name)).length;
  return {
    completed,
    total: skills.length,
    percent: Math.round((completed / skills.length) * 100),
  };
}

export { CAREER_FIELDS, LEGACY_ROLE_TO_FIELD, getRecommendedUserSkill, getUserSkillCompletion };
