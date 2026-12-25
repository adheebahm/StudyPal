-- ============================================================================
-- StudyPal Database Schema (Supabase / PostgreSQL)
-- Run this script once in the Supabase SQL Editor for a fresh project.
-- For existing projects that already have `skill_progress`, run:
--   supabase/migrations/20261223_user_skills.sql
-- Every table includes user_id referencing auth.users(id) with ON DELETE CASCADE
-- and strict Row Level Security (RLS) so each student sees only their own rows.
-- ============================================================================

-- 1. Profiles
create table if not exists public.profiles (
  user_id uuid primary key default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null default '',
  field text,
  job_role text,
  free_minutes int not null default 180
    check (free_minutes between 0 and 960),
  onboarding_completed boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 2. Subjects
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0),
  credits int not null check (credits between 1 and 6),
  weakness int not null check (weakness between 1 and 5),
  created_at timestamptz not null default now()
);

create index if not exists subjects_user_id_idx on public.subjects (user_id);

-- 3. Tasks (Exams & Assignments)
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  subject_id uuid not null references public.subjects (id) on delete cascade,
  title text not null check (char_length(trim(title)) > 0),
  type text not null check (type in ('exam', 'assignment')),
  due_at timestamptz not null,
  done boolean not null default false,
  done_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists tasks_user_id_idx on public.tasks (user_id);
create index if not exists tasks_due_at_idx on public.tasks (due_at);
create index if not exists tasks_subject_id_idx on public.tasks (subject_id);

-- 4. User Skills (catalog + custom skills with todo / learning / done state)
create table if not exists public.user_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0),
  source text not null default 'custom' check (source in ('catalog', 'custom')),
  status text not null default 'todo' check (status in ('todo', 'learning', 'done')),
  position int not null default 0 check (position >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists user_skills_user_lower_name_idx
  on public.user_skills (user_id, lower(trim(name)));

create index if not exists user_skills_user_position_idx
  on public.user_skills (user_id, position);

-- 5. Study Logs (actual minutes studied from timer or manual log)
create table if not exists public.study_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  task_id uuid references public.tasks (id) on delete set null,
  subject_id uuid references public.subjects (id) on delete set null,
  minutes int not null check (minutes > 0 and minutes <= 960),
  note text,
  logged_at timestamptz not null default now()
);

create index if not exists study_logs_user_id_idx on public.study_logs (user_id);
create index if not exists study_logs_logged_at_idx on public.study_logs (logged_at);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.tasks enable row level security;
alter table public.user_skills enable row level security;
alter table public.study_logs enable row level security;

-- Drop policies first so the script can be safely re-run
drop policy if exists "profiles_own_all" on public.profiles;
drop policy if exists "subjects_own_all" on public.subjects;
drop policy if exists "tasks_own_all" on public.tasks;
drop policy if exists "user_skills_own_all" on public.user_skills;
drop policy if exists "study_logs_own_all" on public.study_logs;

create policy "profiles_own_all" on public.profiles
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "subjects_own_all" on public.subjects
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "tasks_own_all" on public.tasks
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "user_skills_own_all" on public.user_skills
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "study_logs_own_all" on public.study_logs
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
