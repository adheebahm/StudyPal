import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase.js';

const AuthContext = createContext(null);

const LOCAL_USERS_KEY = 'studypal_local_users_v1';
const LOCAL_SESSION_KEY = 'studypal_local_session_v1';

function readLocalUsers() {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function makeUuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `u-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function hashLocalPassword(password) {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(`studypal::${password}`);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // fallback if subtle crypto unavailable
  }
  return btoa(password);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [passwordRecovery, setPasswordRecovery] = useState(false);

  useEffect(() => {
    let active = true;

    if (isSupabaseConfigured && supabase) {
      supabase.auth
        .getSession()
        .then(({ data }) => {
          if (!active) return;
          setUser(data?.session?.user ?? null);
          setLoading(false);
        })
        .catch(() => {
          if (!active) return;
          setUser(null);
          setLoading(false);
        });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, session) => {
        if (!active) return;
        setUser(session?.user ?? null);
        if (event === 'PASSWORD_RECOVERY') {
          setPasswordRecovery(true);
        }
        setLoading(false);
      });

      return () => {
        active = false;
        subscription.unsubscribe();
      };
    }

    // Local browser mode when Supabase env vars are not configured yet
    try {
      const rawSession = localStorage.getItem(LOCAL_SESSION_KEY);
      if (rawSession) {
        const parsed = JSON.parse(rawSession);
        const users = readLocalUsers();
        const found = users.find((u) => u.id === parsed.id);
        if (found) {
          setUser({ id: found.id, email: found.email, user_metadata: { name: found.name } });
        }
      }
    } catch {
      // ignore
    }
    setLoading(false);
    return () => {
      active = false;
    };
  }, []);

  const signUp = useCallback(async ({ email, password, name = '' }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { name: name.trim() } },
      });
      if (error) return { error: error.message };
      return {
        user: data.user,
        needsEmailConfirm: Boolean(data.user && !data.session),
      };
    }

    const users = readLocalUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { error: 'An account with this email already exists.' };
    }
    const passwordHash = await hashLocalPassword(password);
    const newUser = {
      id: makeUuid(),
      email: cleanEmail,
      name: name.trim() || cleanEmail.split('@')[0],
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    writeLocalUsers([...users, newUser]);
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ id: newUser.id }));
    const sessionUser = {
      id: newUser.id,
      email: newUser.email,
      user_metadata: { name: newUser.name },
    };
    setUser(sessionUser);
    return { user: sessionUser, needsEmailConfirm: false };
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) return { error: error.message };
      return { user: data.user };
    }

    const users = readLocalUsers();
    const found = users.find((u) => u.email === cleanEmail);
    const passwordHash = await hashLocalPassword(password);
    if (!found || found.passwordHash !== passwordHash) {
      return { error: 'Incorrect email or password. Please try again.' };
    }
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ id: found.id }));
    const sessionUser = {
      id: found.id,
      email: found.email,
      user_metadata: { name: found.name },
    };
    setUser(sessionUser);
    return { user: sessionUser };
  }, []);

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
    setUser(null);
    setPasswordRecovery(false);
  }, []);

  const requestPasswordReset = useCallback(async (email) => {
    const cleanEmail = email.trim().toLowerCase();
    if (isSupabaseConfigured && supabase) {
      const redirectTo = `${window.location.origin}/reset-password`;
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, { redirectTo });
      if (error) return { error: error.message };
      return { ok: true };
    }

    const users = readLocalUsers();
    const exists = users.some((u) => u.email === cleanEmail);
    if (!exists) {
      return { error: 'No local account found for that email address.' };
    }
    return { ok: true, localResetEmail: cleanEmail };
  }, []);

  const updatePassword = useCallback(async (newPassword, localResetEmail = null) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) return { error: error.message };
      setPasswordRecovery(false);
      return { ok: true };
    }

    const users = readLocalUsers();
    const targetEmail = localResetEmail?.trim().toLowerCase() || user?.email;
    const idx = users.findIndex((u) => u.email === targetEmail);
    if (idx === -1) return { error: 'Unable to find that account to update.' };
    const passwordHash = await hashLocalPassword(newPassword);
    users[idx] = { ...users[idx], passwordHash };
    writeLocalUsers(users);
    setPasswordRecovery(false);
    return { ok: true };
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isLocalMode: !isSupabaseConfigured,
        passwordRecovery,
        signUp,
        signIn,
        signOut,
        requestPasswordReset,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
