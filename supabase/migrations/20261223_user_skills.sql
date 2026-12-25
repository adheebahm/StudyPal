-- ============================================================================
-- Migration: 20261223_user_skills.sql
-- Safe, transactional, idempotent migration from legacy `skill_progress`
-- to `user_skills` + adds `profiles.field`.
-- Run this in the Supabase SQL Editor for existing databases.
-- ============================================================================

begin;

-- 1. Add `field` column to profiles (nullable; catalog name or custom text)
alter table public.profiles
  add column if not exists field text;

-- 2. Backfill `field` for the 4 legacy job roles where `field` is still null
update public.profiles
set field = 'Information Technology and Computer Science'
where field is null
  and job_role in (
    'Web developer',
    'Data analyst',
    'UI/UX designer',
    'Network engineer'
  );

-- 3. Create `user_skills` table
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

alter table public.user_skills enable row level security;

drop policy if exists "user_skills_own_all" on public.user_skills;
create policy "user_skills_own_all" on public.user_skills
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Migrate existing rows from `skill_progress` (if it still exists), then drop it
do $$
begin
  if exists (
    select 1
    from information_schema.tables
    where table_schema = 'public'
      and table_name = 'skill_progress'
  ) then
    insert into public.user_skills (user_id, name, source, status, position, created_at, updated_at)
    select
      sp.user_id,
      trim(sp.skill),
      'catalog',
      'done',
      (row_number() over (partition by sp.user_id order by sp.completed_at asc, sp.skill asc) - 1)::int,
      coalesce(sp.completed_at, now()),
      now()
    from public.skill_progress sp
    where char_length(trim(sp.skill)) > 0
    on conflict (user_id, lower(trim(name)))
    do update set
      status = 'done',
      updated_at = now();

    drop table public.skill_progress;
  end if;
end $$;

commit;
