import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase.js';
import { getSampleDataset } from '../lib/sampleData.js';
import { buildDailyPlanSummary } from '../lib/priority.js';
import {
  getRecommendedUserSkill,
  migrateLegacyLocalData,
  normalizeSkillName,
  reorderSkillList,
  sortUserSkills,
  validateSkillName,
} from '../lib/skills.js';
import { useAuth } from './AuthContext.jsx';

const DataContext = createContext(null);

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getLocalStoreKey(userId) {
  return `studypal_data_v1_${userId}`;
}

function emptyStore(name = '') {
  return {
    profile: {
      name,
      field: '',
      job_role: '',
      free_minutes: 180,
      onboarding_completed: false,
    },
    subjects: [],
    tasks: [],
    userSkills: [],
    studyLogs: [],
  };
}

function readLocalStore(userId, fallbackName = '') {
  try {
    const raw = localStorage.getItem(getLocalStoreKey(userId));
    if (!raw) return emptyStore(fallbackName);
    const parsed = JSON.parse(raw);
    const { profile: migratedProfile, userSkills, migrated } = migrateLegacyLocalData(
      parsed,
      () => makeId()
    );
    const next = {
      profile: {
        ...emptyStore(fallbackName).profile,
        ...migratedProfile,
      },
      subjects: Array.isArray(parsed.subjects) ? parsed.subjects : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      userSkills,
      studyLogs: Array.isArray(parsed.studyLogs) ? parsed.studyLogs : [],
    };
    if (migrated) {
      localStorage.setItem(getLocalStoreKey(userId), JSON.stringify(next));
    }
    return next;
  } catch {
    return emptyStore(fallbackName);
  }
}

function writeLocalStore(userId, state) {
  localStorage.setItem(getLocalStoreKey(userId), JSON.stringify(state));
}

export function DataProvider({ children }) {
  const { user, isLocalMode } = useAuth();
  const [state, setState] = useState(() => emptyStore());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const persistLocal = useCallback(
    (updater) => {
      if (!user) return;
      setState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        writeLocalStore(user.id, next);
        return next;
      });
    },
    [user]
  );

  const loadData = useCallback(async () => {
    if (!user) {
      setState(emptyStore());
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    if (isLocalMode || !supabase) {
      const local = readLocalStore(user.id, user.user_metadata?.name || '');
      setState(local);
      setLoading(false);
      return;
    }

    try {
      const [profileRes, subjectsRes, tasksRes, skillsRes, logsRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle(),
        supabase.from('subjects').select('*').eq('user_id', user.id).order('created_at', { ascending: true }),
        supabase.from('tasks').select('*').eq('user_id', user.id).order('due_at', { ascending: true }),
        supabase
          .from('user_skills')
          .select('*')
          .eq('user_id', user.id)
          .order('position', { ascending: true }),
        supabase.from('study_logs').select('*').eq('user_id', user.id).order('logged_at', { ascending: false }),
      ]);

      const firstError =
        profileRes.error || subjectsRes.error || tasksRes.error || skillsRes.error || logsRes.error;
      if (firstError) throw firstError;

      const profile = profileRes.data || {
        name: user.user_metadata?.name || '',
        field: '',
        job_role: '',
        free_minutes: 180,
        onboarding_completed: (subjectsRes.data || []).length > 0,
      };

      setState({
        profile: {
          name: profile.name || '',
          field: profile.field || '',
          job_role: profile.job_role || '',
          free_minutes: Number.isFinite(profile.free_minutes) ? profile.free_minutes : 180,
          onboarding_completed: Boolean(profile.onboarding_completed),
        },
        subjects: subjectsRes.data || [],
        tasks: tasksRes.data || [],
        userSkills: sortUserSkills(skillsRes.data || []),
        studyLogs: logsRes.data || [],
      });
    } catch (err) {
      setError(err?.message || 'Could not load your study data.');
    } finally {
      setLoading(false);
    }
  }, [user, isLocalMode]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Enrich tasks with subject name, credits, and weakness rating
  const enrichedTasks = useMemo(() => {
    const subjectMap = new Map(state.subjects.map((s) => [s.id, s]));
    return state.tasks.map((task) => {
      const sub = subjectMap.get(task.subject_id);
      return {
        ...task,
        subject_name: sub?.name || 'Subject',
        credits: sub?.credits ?? 2,
        weakness: sub?.weakness ?? 3,
      };
    });
  }, [state.tasks, state.subjects]);

  const sortedUserSkills = useMemo(() => sortUserSkills(state.userSkills), [state.userSkills]);

  const recommendedSkillObj = useMemo(
    () => getRecommendedUserSkill(sortedUserSkills),
    [sortedUserSkills]
  );

  const recommendedSkill = recommendedSkillObj?.name || null;

  const planSummary = useMemo(
    () => buildDailyPlanSummary(enrichedTasks, state.profile.free_minutes, recommendedSkillObj),
    [enrichedTasks, state.profile.free_minutes, recommendedSkillObj]
  );

  // ---- Profile ----
  const updateProfile = useCallback(
    async (patch) => {
      if (!user) return { error: 'Not signed in.' };
      const merged = { ...state.profile, ...patch };
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
        return { data: merged };
      }
      const { error: err } = await supabase.from('profiles').upsert({
        user_id: user.id,
        name: merged.name,
        field: merged.field || null,
        job_role: merged.job_role || null,
        free_minutes: Number(merged.free_minutes),
        onboarding_completed: Boolean(merged.onboarding_completed),
        updated_at: new Date().toISOString(),
      });
      if (err) return { error: err.message };
      setState((prev) => ({ ...prev, profile: merged }));
      return { data: merged };
    },
    [user, isLocalMode, state.profile, persistLocal]
  );

  // ---- Subjects ----
  const addSubject = useCallback(
    async ({ name, credits, weakness }) => {
      if (!user) return { error: 'Not signed in.' };
      const payload = {
        name: name.trim(),
        credits: Math.max(1, Math.min(6, Number(credits) || 3)),
        weakness: Math.max(1, Math.min(5, Number(weakness) || 3)),
      };
      if (isLocalMode || !supabase) {
        const created = { id: makeId(), user_id: user.id, ...payload, created_at: new Date().toISOString() };
        persistLocal((prev) => ({ ...prev, subjects: [...prev.subjects, created] }));
        return { data: created };
      }
      const { data, error: err } = await supabase
        .from('subjects')
        .insert({ user_id: user.id, ...payload })
        .select()
        .single();
      if (err) return { error: err.message };
      setState((prev) => ({ ...prev, subjects: [...prev.subjects, data] }));
      return { data };
    },
    [user, isLocalMode, persistLocal]
  );

  const updateSubject = useCallback(
    async (id, patch) => {
      if (!user) return { error: 'Not signed in.' };
      const payload = {
        ...(patch.name !== undefined ? { name: patch.name.trim() } : {}),
        ...(patch.credits !== undefined ? { credits: Math.max(1, Math.min(6, Number(patch.credits))) } : {}),
        ...(patch.weakness !== undefined ? { weakness: Math.max(1, Math.min(5, Number(patch.weakness))) } : {}),
      };
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          subjects: prev.subjects.map((s) => (s.id === id ? { ...s, ...payload } : s)),
        }));
        return { ok: true };
      }
      const { data, error: err } = await supabase
        .from('subjects')
        .update(payload)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();
      if (err) return { error: err.message };
      setState((prev) => ({
        ...prev,
        subjects: prev.subjects.map((s) => (s.id === id ? data : s)),
      }));
      return { data };
    },
    [user, isLocalMode, persistLocal]
  );

  const deleteSubject = useCallback(
    async (id) => {
      if (!user) return { error: 'Not signed in.' };
      const prevSubject = state.subjects.find((s) => s.id === id);
      const prevTasks = state.tasks.filter((t) => t.subject_id === id);
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          subjects: prev.subjects.filter((s) => s.id !== id),
          tasks: prev.tasks.filter((t) => t.subject_id !== id),
        }));
        return { ok: true, deletedSubject: prevSubject, deletedTasks: prevTasks };
      }
      const { error: err } = await supabase.from('subjects').delete().eq('id', id).eq('user_id', user.id);
      if (err) return { error: err.message };
      setState((prev) => ({
        ...prev,
        subjects: prev.subjects.filter((s) => s.id !== id),
        tasks: prev.tasks.filter((t) => t.subject_id !== id),
      }));
      return { ok: true, deletedSubject: prevSubject, deletedTasks: prevTasks };
    },
    [user, isLocalMode, state.subjects, state.tasks, persistLocal]
  );

  const restoreSubject = useCallback(
    async (subject, tasks = []) => {
      if (!user || !subject) return;
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          subjects: [...prev.subjects, subject],
          tasks: [...prev.tasks, ...tasks],
        }));
        return;
      }
      const { data: subData } = await supabase
        .from('subjects')
        .insert({
          id: subject.id,
          user_id: user.id,
          name: subject.name,
          credits: subject.credits,
          weakness: subject.weakness,
        })
        .select()
        .single();
      if (subData) {
        let restoredTasks = [];
        if (tasks.length > 0) {
          const { data: tData } = await supabase
            .from('tasks')
            .insert(
              tasks.map((t) => ({
                id: t.id,
                user_id: user.id,
                subject_id: subData.id,
                title: t.title,
                type: t.type,
                due_at: t.due_at,
                done: t.done,
                done_at: t.done_at,
              }))
            )
            .select();
          restoredTasks = tData || [];
        }
        setState((prev) => ({
          ...prev,
          subjects: [...prev.subjects, subData],
          tasks: [...prev.tasks, ...restoredTasks],
        }));
      }
    },
    [user, isLocalMode, persistLocal]
  );

  // ---- Tasks ----
  const addTask = useCallback(
    async ({ subject_id, title, type, due_at }) => {
      if (!user) return { error: 'Not signed in.' };
      const payload = {
        subject_id,
        title: title.trim(),
        type: type === 'exam' ? 'exam' : 'assignment',
        due_at: new Date(due_at).toISOString(),
        done: false,
        done_at: null,
      };
      if (isLocalMode || !supabase) {
        const created = { id: makeId(), user_id: user.id, ...payload, created_at: new Date().toISOString() };
        persistLocal((prev) => ({ ...prev, tasks: [...prev.tasks, created] }));
        return { data: created };
      }
      const { data, error: err } = await supabase
        .from('tasks')
        .insert({ user_id: user.id, ...payload })
        .select()
        .single();
      if (err) return { error: err.message };
      setState((prev) => ({ ...prev, tasks: [...prev.tasks, data] }));
      return { data };
    },
    [user, isLocalMode, persistLocal]
  );

  const updateTask = useCallback(
    async (id, patch) => {
      if (!user) return { error: 'Not signed in.' };
      const payload = {
        ...(patch.subject_id !== undefined ? { subject_id: patch.subject_id } : {}),
        ...(patch.title !== undefined ? { title: patch.title.trim() } : {}),
        ...(patch.type !== undefined ? { type: patch.type === 'exam' ? 'exam' : 'assignment' } : {}),
        ...(patch.due_at !== undefined ? { due_at: new Date(patch.due_at).toISOString() } : {}),
        ...(patch.done !== undefined ? { done: Boolean(patch.done) } : {}),
        ...(patch.done_at !== undefined ? { done_at: patch.done_at } : {}),
      };
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...payload } : t)),
        }));
        return { ok: true };
      }
      const { data, error: err } = await supabase
        .from('tasks')
        .update(payload)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();
      if (err) return { error: err.message };
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? data : t)),
      }));
      return { data };
    },
    [user, isLocalMode, persistLocal]
  );

  const toggleTaskDone = useCallback(
    async (id, nextDone = null) => {
      const target = state.tasks.find((t) => t.id === id);
      if (!target) return { error: 'Task not found.' };
      const done = nextDone === null ? !target.done : Boolean(nextDone);
      const done_at = done ? new Date().toISOString() : null;
      return updateTask(id, { done, done_at });
    },
    [state.tasks, updateTask]
  );

  const deleteTask = useCallback(
    async (id) => {
      if (!user) return { error: 'Not signed in.' };
      const prevTask = state.tasks.find((t) => t.id === id);
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((t) => t.id !== id),
        }));
        return { ok: true, deletedTask: prevTask };
      }
      const { error: err } = await supabase.from('tasks').delete().eq('id', id).eq('user_id', user.id);
      if (err) return { error: err.message };
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== id),
      }));
      return { ok: true, deletedTask: prevTask };
    },
    [user, isLocalMode, state.tasks, persistLocal]
  );

  const restoreTask = useCallback(
    async (task) => {
      if (!user || !task) return;
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({ ...prev, tasks: [...prev.tasks, task] }));
        return;
      }
      const { data } = await supabase
        .from('tasks')
        .insert({
          id: task.id,
          user_id: user.id,
          subject_id: task.subject_id,
          title: task.title,
          type: task.type,
          due_at: task.due_at,
          done: task.done,
          done_at: task.done_at,
        })
        .select()
        .single();
      if (data) setState((prev) => ({ ...prev, tasks: [...prev.tasks, data] }));
    },
    [user, isLocalMode, persistLocal]
  );

  // ---- User Skills CRUD ----
  const addUserSkill = useCallback(
    async ({ name, source = 'custom', status = 'todo' }) => {
      if (!user) return { error: 'Not signed in.' };
      const check = validateSkillName(name, state.userSkills);
      if (!check.valid) return { error: check.error };

      const maxPos = state.userSkills.reduce((m, s) => Math.max(m, s.position ?? 0), -1);
      const payload = {
        name: check.value,
        source: source === 'catalog' ? 'catalog' : 'custom',
        status: ['todo', 'learning', 'done'].includes(status) ? status : 'todo',
        position: maxPos + 1,
      };

      if (isLocalMode || !supabase) {
        const created = {
          id: makeId(),
          user_id: user.id,
          ...payload,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        persistLocal((prev) => ({ ...prev, userSkills: sortUserSkills([...prev.userSkills, created]) }));
        return { data: created };
      }

      const { data, error: err } = await supabase
        .from('user_skills')
        .insert({ user_id: user.id, ...payload })
        .select()
        .single();
      if (err) {
        if (err.code === '23505') return { error: 'This skill is already in your list.' };
        return { error: err.message };
      }
      setState((prev) => ({ ...prev, userSkills: sortUserSkills([...prev.userSkills, data]) }));
      return { data };
    },
    [user, isLocalMode, state.userSkills, persistLocal]
  );

  const updateUserSkill = useCallback(
    async (id, patch) => {
      if (!user) return { error: 'Not signed in.' };
      const payload = {};
      if (patch.name !== undefined) {
        const check = validateSkillName(patch.name, state.userSkills, id);
        if (!check.valid) return { error: check.error };
        payload.name = check.value;
      }
      if (patch.status !== undefined && ['todo', 'learning', 'done'].includes(patch.status)) {
        payload.status = patch.status;
      }
      if (patch.position !== undefined) {
        payload.position = Math.max(0, Number(patch.position) || 0);
      }
      if (patch.source !== undefined) {
        payload.source = patch.source === 'catalog' ? 'catalog' : 'custom';
      }
      payload.updated_at = new Date().toISOString();

      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          userSkills: sortUserSkills(
            prev.userSkills.map((s) => (s.id === id ? { ...s, ...payload } : s))
          ),
        }));
        return { ok: true };
      }

      const { data, error: err } = await supabase
        .from('user_skills')
        .update(payload)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();
      if (err) {
        if (err.code === '23505') return { error: 'This skill is already in your list.' };
        return { error: err.message };
      }
      setState((prev) => ({
        ...prev,
        userSkills: sortUserSkills(prev.userSkills.map((s) => (s.id === id ? data : s))),
      }));
      return { data };
    },
    [user, isLocalMode, state.userSkills, persistLocal]
  );

  const deleteUserSkill = useCallback(
    async (id) => {
      if (!user) return { error: 'Not signed in.' };
      const deletedSkill = state.userSkills.find((s) => s.id === id);
      if (isLocalMode || !supabase) {
        persistLocal((prev) => {
          const remaining = sortUserSkills(prev.userSkills.filter((s) => s.id !== id)).map(
            (s, position) => ({ ...s, position })
          );
          return { ...prev, userSkills: remaining };
        });
        return { ok: true, deletedSkill };
      }
      const { error: err } = await supabase
        .from('user_skills')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);
      if (err) return { error: err.message };
      setState((prev) => ({
        ...prev,
        userSkills: sortUserSkills(prev.userSkills.filter((s) => s.id !== id)).map(
          (s, position) => ({ ...s, position })
        ),
      }));
      return { ok: true, deletedSkill };
    },
    [user, isLocalMode, state.userSkills, persistLocal]
  );

  const restoreUserSkill = useCallback(
    async (skill) => {
      if (!user || !skill) return;
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({
          ...prev,
          userSkills: sortUserSkills([...prev.userSkills, skill]).map((s, position) => ({
            ...s,
            position,
          })),
        }));
        return;
      }
      const { data } = await supabase
        .from('user_skills')
        .insert({
          id: skill.id,
          user_id: user.id,
          name: skill.name,
          source: skill.source || 'custom',
          status: skill.status || 'todo',
          position: skill.position ?? 0,
        })
        .select()
        .single();
      if (data) {
        setState((prev) => ({
          ...prev,
          userSkills: sortUserSkills([...prev.userSkills, data]),
        }));
      }
    },
    [user, isLocalMode, persistLocal]
  );

  const reorderUserSkills = useCallback(
    async (skillId, direction) => {
      if (!user) return { error: 'Not signed in.' };
      const reordered = reorderSkillList(state.userSkills, skillId, direction);
      if (isLocalMode || !supabase) {
        persistLocal((prev) => ({ ...prev, userSkills: reordered }));
        return { ok: true };
      }
      setState((prev) => ({ ...prev, userSkills: reordered }));
      try {
        await Promise.all(
          reordered.map((s) =>
            supabase
              .from('user_skills')
              .update({ position: s.position, updated_at: new Date().toISOString() })
              .eq('id', s.id)
              .eq('user_id', user.id)
          )
        );
        return { ok: true };
      } catch (err) {
        await loadData();
        return { error: err?.message || 'Could not reorder skills.' };
      }
    },
    [user, isLocalMode, state.userSkills, persistLocal, loadData]
  );

  /**
   * Bulk import skills (deduplicated case-insensitively) from any catalog role
   * or onboarding review step.
   */
  const importCatalogSkills = useCallback(
    async (skillsList = []) => {
      if (!user) return { error: 'Not signed in.' };
      const existingKeys = new Set(state.userSkills.map((s) => normalizeSkillName(s.name)));
      const seen = new Set();
      let nextPos = state.userSkills.reduce((m, s) => Math.max(m, s.position ?? 0), -1) + 1;
      const toInsert = [];

      for (const item of skillsList) {
        const cleanName = String(item.name || '').trim().replace(/\s+/g, ' ');
        const key = normalizeSkillName(cleanName);
        if (!key || existingKeys.has(key) || seen.has(key)) continue;
        seen.add(key);
        toInsert.push({
          name: cleanName,
          source: item.source === 'custom' ? 'custom' : 'catalog',
          status: ['todo', 'learning', 'done'].includes(item.status) ? item.status : 'todo',
          position: nextPos++,
        });
      }

      if (toInsert.length === 0) return { added: 0 };

      if (isLocalMode || !supabase) {
        const now = new Date().toISOString();
        const created = toInsert.map((item) => ({
          id: makeId(),
          user_id: user.id,
          ...item,
          created_at: now,
          updated_at: now,
        }));
        persistLocal((prev) => ({
          ...prev,
          userSkills: sortUserSkills([...prev.userSkills, ...created]),
        }));
        return { added: created.length, data: created };
      }

      const { data, error: err } = await supabase
        .from('user_skills')
        .insert(toInsert.map((item) => ({ user_id: user.id, ...item })))
        .select();
      if (err) return { error: err.message };
      setState((prev) => ({
        ...prev,
        userSkills: sortUserSkills([...prev.userSkills, ...(data || [])]),
      }));
      return { added: (data || []).length, data };
    },
    [user, isLocalMode, state.userSkills, persistLocal]
  );

  /**
   * Apply a safe role change:
   * - Updates profile.field & profile.job_role
   * - Removes ONLY user-selected removableSkillIds
   * - Appends skillsToAdd (deduplicated case-insensitively)
   */
  const applyRoleChange = useCallback(
    async ({ field, jobRole, skillsToAdd = [], removeSkillIds = [] }) => {
      if (!user) return { error: 'Not signed in.' };
      const removeSet = new Set(removeSkillIds);

      if (isLocalMode || !supabase) {
        const now = new Date().toISOString();
        persistLocal((prev) => {
          const kept = prev.userSkills.filter((s) => !removeSet.has(s.id));
          const existingKeys = new Set(kept.map((s) => normalizeSkillName(s.name)));
          const added = [];
          for (const item of skillsToAdd) {
            const cleanName = String(item.name || '').trim().replace(/\s+/g, ' ');
            const key = normalizeSkillName(cleanName);
            if (!key || existingKeys.has(key)) continue;
            existingKeys.add(key);
            added.push({
              id: makeId(),
              user_id: user.id,
              name: cleanName,
              source: item.source === 'custom' ? 'custom' : 'catalog',
              status: ['todo', 'learning', 'done'].includes(item.status) ? item.status : 'todo',
              position: kept.length + added.length,
              created_at: now,
              updated_at: now,
            });
          }
          const normalized = sortUserSkills([...kept, ...added]).map((s, position) => ({
            ...s,
            position,
          }));
          return {
            ...prev,
            profile: { ...prev.profile, field: field || '', job_role: jobRole || '' },
            userSkills: normalized,
          };
        });
        return { ok: true };
      }

      try {
        await updateProfile({ field: field || '', job_role: jobRole || '' });
        if (removeSkillIds.length > 0) {
          const { error: delErr } = await supabase
            .from('user_skills')
            .delete()
            .eq('user_id', user.id)
            .in('id', removeSkillIds);
          if (delErr) throw delErr;
        }
        const remaining = state.userSkills.filter((s) => !removeSet.has(s.id));
        const existingKeys = new Set(remaining.map((s) => normalizeSkillName(s.name)));
        let nextPos = remaining.reduce((m, s) => Math.max(m, s.position ?? 0), -1) + 1;
        const toInsert = [];
        for (const item of skillsToAdd) {
          const cleanName = String(item.name || '').trim().replace(/\s+/g, ' ');
          const key = normalizeSkillName(cleanName);
          if (!key || existingKeys.has(key)) continue;
          existingKeys.add(key);
          toInsert.push({
            user_id: user.id,
            name: cleanName,
            source: item.source === 'custom' ? 'custom' : 'catalog',
            status: ['todo', 'learning', 'done'].includes(item.status) ? item.status : 'todo',
            position: nextPos++,
          });
        }
        if (toInsert.length > 0) {
          const { error: insErr } = await supabase.from('user_skills').insert(toInsert);
          if (insErr) throw insErr;
        }
        await loadData();
        return { ok: true };
      } catch (err) {
        return { error: err?.message || 'Could not update role skills.' };
      }
    },
    [user, isLocalMode, state.userSkills, persistLocal, updateProfile, loadData]
  );

  // ---- Study Logs ----
  const logStudySession = useCallback(
    async ({ task_id = null, subject_id = null, minutes, note = '' }) => {
      if (!user) return { error: 'Not signed in.' };
      const safeMins = Math.max(1, Math.min(960, Math.round(Number(minutes) || 0)));
      const payload = {
        task_id: task_id || null,
        subject_id: subject_id || null,
        minutes: safeMins,
        note: note || null,
        logged_at: new Date().toISOString(),
      };
      if (isLocalMode || !supabase) {
        const created = { id: makeId(), user_id: user.id, ...payload };
        persistLocal((prev) => ({ ...prev, studyLogs: [created, ...prev.studyLogs] }));
        return { data: created };
      }
      const { data, error: err } = await supabase
        .from('study_logs')
        .insert({ user_id: user.id, ...payload })
        .select()
        .single();
      if (err) return { error: err.message };
      setState((prev) => ({ ...prev, studyLogs: [data, ...prev.studyLogs] }));
      return { data };
    },
    [user, isLocalMode, persistLocal]
  );

  // ---- Sample Data Seed (explicit user trigger only) ----
  const loadSampleData = useCallback(async () => {
    if (!user) return { error: 'Not signed in.' };
    const sample = getSampleDataset();
    if (isLocalMode || !supabase) {
      persistLocal({
        profile: {
          ...sample.profile,
          name: state.profile.name || sample.profile.name,
        },
        subjects: sample.subjects.map((s) => ({ ...s, user_id: user.id })),
        tasks: sample.tasks.map((t) => ({ ...t, user_id: user.id })),
        userSkills: sample.userSkills.map((s) => ({ ...s, user_id: user.id })),
        studyLogs: sample.studyLogs.map((l) => ({ ...l, user_id: user.id })),
      });
      return { ok: true };
    }
    try {
      const subjectIdMap = new Map();
      for (const s of sample.subjects) {
        const { data, error: err } = await supabase
          .from('subjects')
          .insert({ user_id: user.id, name: s.name, credits: s.credits, weakness: s.weakness })
          .select()
          .single();
        if (err) throw err;
        subjectIdMap.set(s.id, data.id);
      }
      const taskIdMap = new Map();
      for (const t of sample.tasks) {
        const { data, error: err } = await supabase
          .from('tasks')
          .insert({
            user_id: user.id,
            subject_id: subjectIdMap.get(t.subject_id),
            title: t.title,
            type: t.type,
            due_at: t.due_at,
            done: t.done,
            done_at: t.done_at,
          })
          .select()
          .single();
        if (err) throw err;
        taskIdMap.set(t.id, data.id);
      }
      await supabase.from('profiles').upsert({
        user_id: user.id,
        name: state.profile.name || sample.profile.name,
        field: sample.profile.field,
        job_role: sample.profile.job_role,
        free_minutes: sample.profile.free_minutes,
        onboarding_completed: true,
        updated_at: new Date().toISOString(),
      });
      for (const skill of sample.userSkills) {
        await supabase.from('user_skills').upsert({
          user_id: user.id,
          name: skill.name,
          source: skill.source,
          status: skill.status,
          position: skill.position,
        });
      }
      for (const log of sample.studyLogs) {
        await supabase.from('study_logs').insert({
          user_id: user.id,
          task_id: taskIdMap.get(log.task_id) || null,
          subject_id: subjectIdMap.get(log.subject_id) || null,
          minutes: log.minutes,
          logged_at: log.logged_at,
        });
      }
      await loadData();
      return { ok: true };
    } catch (err) {
      return { error: err?.message || 'Could not load sample data.' };
    }
  }, [user, isLocalMode, state.profile.name, persistLocal, loadData]);

  // ---- Delete All User Data ----
  const deleteAllData = useCallback(async () => {
    if (!user) return { error: 'Not signed in.' };
    if (isLocalMode || !supabase) {
      const fresh = emptyStore(state.profile.name);
      persistLocal(fresh);
      return { ok: true };
    }
    try {
      await Promise.all([
        supabase.from('study_logs').delete().eq('user_id', user.id),
        supabase.from('tasks').delete().eq('user_id', user.id),
        supabase.from('subjects').delete().eq('user_id', user.id),
        supabase.from('user_skills').delete().eq('user_id', user.id),
        supabase.from('profiles').upsert({
          user_id: user.id,
          name: state.profile.name,
          field: null,
          job_role: null,
          free_minutes: 180,
          onboarding_completed: false,
          updated_at: new Date().toISOString(),
        }),
      ]);
      setState(emptyStore(state.profile.name));
      return { ok: true };
    } catch (err) {
      return { error: err?.message || 'Could not delete your data.' };
    }
  }, [user, isLocalMode, state.profile.name, persistLocal]);

  const exportAllData = useCallback(() => {
    return {
      exportedAt: new Date().toISOString(),
      mode: isLocalMode ? 'local' : 'supabase',
      profile: state.profile,
      subjects: state.subjects,
      tasks: state.tasks,
      user_skills: sortedUserSkills,
      studyLogs: state.studyLogs,
    };
  }, [isLocalMode, state, sortedUserSkills]);

  return (
    <DataContext.Provider
      value={{
        profile: state.profile,
        subjects: state.subjects,
        tasks: enrichedTasks,
        rawTasks: state.tasks,
        userSkills: sortedUserSkills,
        studyLogs: state.studyLogs,
        recommendedSkill,
        recommendedSkillObj,
        planSummary,
        loading,
        error,
        refresh: loadData,
        updateProfile,
        addSubject,
        updateSubject,
        deleteSubject,
        restoreSubject,
        addTask,
        updateTask,
        toggleTaskDone,
        deleteTask,
        restoreTask,
        addUserSkill,
        updateUserSkill,
        deleteUserSkill,
        restoreUserSkill,
        reorderUserSkills,
        importCatalogSkills,
        applyRoleChange,
        logStudySession,
        loadSampleData,
        deleteAllData,
        exportAllData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
