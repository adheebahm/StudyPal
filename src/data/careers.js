import { CAREERS_PART_A } from './careersPartA.js';
import { CAREERS_PART_B } from './careersPartB.js';

export const CAREER_FIELDS = [...CAREERS_PART_A, ...CAREERS_PART_B];

// Legacy mapping so existing accounts with one of the 4 original roles get their field backfilled cleanly.
export const LEGACY_ROLE_TO_FIELD = {
  'Web developer': 'Information Technology and Computer Science',
  'Data analyst': 'Information Technology and Computer Science',
  'UI/UX designer': 'Information Technology and Computer Science',
  'Network engineer': 'Information Technology and Computer Science',
};

export function findFieldByNameOrId(value) {
  if (!value) return null;
  const target = String(value).trim().toLowerCase();
  return (
    CAREER_FIELDS.find(
      (f) => f.id.toLowerCase() === target || f.name.toLowerCase() === target
    ) || null
  );
}

export function findRoleByNameOrId(value, fieldValue = null) {
  if (!value) return null;
  const target = String(value).trim().toLowerCase();
  const pool = fieldValue
    ? (() => {
        const f = findFieldByNameOrId(fieldValue);
        return f ? [f] : CAREER_FIELDS;
      })()
    : CAREER_FIELDS;

  for (const field of pool) {
    const match = field.roles.find(
      (r) => r.id.toLowerCase() === target || r.name.toLowerCase() === target
    );
    if (match) return { field, role: match };
  }
  return null;
}

export function searchFields(query = '') {
  const q = query.trim().toLowerCase();
  if (!q) return CAREER_FIELDS;
  return CAREER_FIELDS.filter(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      f.shortName.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      f.roles.some((r) => r.name.toLowerCase().includes(q))
  );
}

export function searchRolesInField(field, query = '') {
  if (!field) return [];
  const q = query.trim().toLowerCase();
  if (!q) return field.roles;
  return field.roles.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.skills.some((s) => s.name.toLowerCase().includes(q))
  );
}

export function getAllCatalogRoles() {
  return CAREER_FIELDS.flatMap((field) =>
    field.roles.map((role) => ({ field, role }))
  );
}
