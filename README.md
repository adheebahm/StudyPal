# StudyPal

StudyPal helps university students decide what to work on today by ranking exams, assignments, and target career skills into a calm daily plan with transparent scoring and `.ics` calendar reminders.

## Features

- **Explainable priority engine** (`src/lib/priority.js`) — pure functions covered by Vitest unit tests implementing:
  - `score = 0.5 * urgency + 0.3 * importance + 0.2 * weakness`
  - Dynamic skill time share (`0%` if a deadline is within 3 days, `20%` within 14 days, `50%` later, `100%` if no open deadlines, `0%` if no job role selected).
  - Top 3 task allocation in 15-minute blocks using largest-remainder rounding.
  - Separate Overdue list so past-due items never distort today's plan.
- **Complete student workflow**:
  - Public Landing page with an interactive **Sample** preview, features, and scoring guide.
  - Auth (register, log in, forgot password, reset password) with protected routes.
  - 3-step guided Onboarding (subjects, target job role, daily free hours).
  - Dashboard with top priority highlight, 4 stat cards, Today's plan, score breakdowns, focus timer modal, overdue list, upcoming timeline, skill progress ring, and weekly study chart.
  - Deadlines page with **List & Calendar views**, search, filters, Undo toasts, and single/bulk `.ics` reminder export (with 3-day and 1-day `VALARM` alerts).
  - Subjects CRUD cards with credit & difficulty meters.
  - Career Skills roadmaps (Web developer, Data analyst, UI/UX designer, Network engineer).
  - Insights page showing **real data only** (14-day chart, minutes by subject, completion rate, manual session logger).
  - Settings page (profile, job role, free hours, theme toggle, JSON & `.ics` export, delete all data).
  - Live `/styleguide` page showcasing all three-layer design tokens and UI primitives.
  - Interactive project presentation deck at `/presentation.html` (powered by Chart.js and StudyPal tokens).

## Quick Start

```bash
npm install
npm run dev
```

When `.env.local` is not configured yet, StudyPal runs in **local browser mode** with strict per-user account isolation in `localStorage`. Each account only sees its own data.

## Connect Supabase (Cloud Auth & Postgres)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run the full contents of [`supabase/schema.sql`](./supabase/schema.sql).
   - Creates `profiles`, `subjects`, `tasks`, `skill_progress`, and `study_logs`.
   - Enables **Row Level Security (RLS)** on every table so each student can only access their own rows.
3. Copy `.env.example` to `.env.local` and paste your **Project URL** and **anon / publishable key** (never use `service_role`):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

4. Restart `npm run dev`. StudyPal switches automatically to live Supabase Auth & Postgres.

## Scripts

```bash
npm run dev              # Start Vite dev server
npm run test             # Run Vitest priority engine tests
npm run build            # Build production bundle
npm run preview          # Preview production build
```

## Deploy to Vercel

1. Push this repository to GitHub (`.env.local` is git-ignored).
2. Import the repository into Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables.
4. `vercel.json` is already configured with SPA rewrites so React Router refreshes work.
5. Deploy, then add your Vercel URL as the **Site URL** in Supabase Authentication settings.

## Assets & Documentation

- [`docs/brand-guidelines.md`](./docs/brand-guidelines.md) — brand voice, color contrast, typography, logo usage.
- [`assets/design-tokens.json`](./assets/design-tokens.json) — W3C-aligned three-layer design tokens.
- [`src/styles/tokens.css`](./src/styles/tokens.css) — primitive → semantic → component CSS variables (light & dark).
- [`assets/banners/studypal-hero-1500x500.html`](./assets/banners/studypal-hero-1500x500.html) — social/header hero banner source.
- [`public/presentation.html`](./public/presentation.html) — 6-slide interactive project deck with Chart.js.

## Limitations & Scope

- Reminders are in-app alerts (for tasks due within 3 days) plus downloadable `.ics` files — no push or email notifications.
- Curriculum input is manual (subjects, credits, self-rating); syllabus file analysis, AI chat, LMS sync, and native mobile apps are intentionally out of scope for v1.
