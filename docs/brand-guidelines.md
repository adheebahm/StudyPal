# StudyPal Brand Guidelines v1.0

> Status: Active — Source of Truth for UI, Copy, and Assets

## Quick Reference

| Element | Value |
|---------|-------|
| Product | StudyPal |
| Positioning | Calm, transparent daily study planner for university students |
| Primary Color | Indigo `#4F46E5` |
| Accent Color | Teal `#0D9488` |
| Primary Font | Inter (single font family across UI) |
| Voice | Calm, Encouraging, Transparent, Student-first |

---

## 1. Color Palette

### Brand & Semantic Colors

| Role | Light | Dark | Usage |
|------|-------|------|-------|
| Primary | `#4F46E5` | `#6366F1` | Primary CTAs, active nav, focus rings, key rankings |
| Primary Hover | `#4338CA` | `#818CF8` | Interactive hover states |
| Accent (Teal) | `#0D9488` | `#2DD4BF` | Career skills, completion progress, positive momentum |
| Warning (Amber) | `#D97706` | `#FBBF24` | Deadlines due within 3 days, caution alerts |
| Danger (Red) | `#DC2626` | `#F87171` | Overdue tasks, destructive actions, form errors |

### Neutral Surfaces

| Role | Light | Dark | Usage |
|------|-------|------|-------|
| App Background | `#F7F8FC` | `#0B1020` | Main viewport canvas |
| Card Surface | `#FFFFFF` | `#12182B` | Elevated soft-bordered cards |
| Surface Subtle | `#F1F3F9` | `#1A2238` | Inputs, secondary panels, skeletons |
| Border | `#E2E6F0` | `#24304F` | Soft 1px structural borders |
| Text Primary | `#0F172A` | `#F1F5F9` | Headings, body copy, tabular metrics |
| Text Secondary | `#475569` | `#94A3B8` | Supporting labels, reasons, timestamps |
| Text Muted | `#64748B` | `#64748B` | Captions, placeholders, empty hints |

### Accessibility Standards
- All body text maintains ≥ 4.5:1 contrast ratio (WCAG AA) in both light and dark modes.
- Urgency and task status are never conveyed by color alone — always paired with an icon and text label (e.g., "Overdue", "Due in 2 days", "Upcoming").
- Visible keyboard focus ring (`2px solid var(--color-focus)`) on every interactive element.

---

## 2. Typography

Single font family: **Inter** (`400`, `500`, `600`, `700`), tabular numerals (`font-variant-numeric: tabular-nums`) on all scores, timers, countdowns, and metrics.

| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Display | 2.5rem–3.5rem | 700 | 1.12 | Landing hero headline |
| Page Title (H1) | 1.75rem | 700 | 1.25 | App page headers |
| Section (H2) | 1.25rem | 600 | 1.35 | Section titles, card group headers |
| Card Title (H3) | 1rem | 600 | 1.4 | Individual card headers |
| Metric | 1.875rem | 700 | 1.1 | KPI numbers (tabular-nums) |
| Body | 0.9375rem–1rem | 400 | 1.55 | Main copy (min 16px in forms on mobile) |
| Small | 0.875rem | 500 | 1.45 | Reasons, table cells, nav links |
| Caption | 0.75rem | 500 | 1.4 | Badges, uppercase labels, meta |

---

## 3. Logo Usage

- **Symbol**: Open rounded book mark in Primary Indigo (`#4F46E5`) with a Teal bookmark page (`#5EEAD4`) symbolizing balanced academic deadlines and career skill growth.
- **Clear space**: Minimum padding equal to 25% of the mark's width on all sides.
- **Minimum sizes**: Mark-only 24px digital; full lockup 120px wide.
- **Don'ts**: Never skew, add drop shadows to the glyph, place on clashing gradients, or alter the indigo/teal ratio.

---

## 4. Voice & Tone

| Trait | We Are | We Are Not |
|-------|--------|------------|
| Calm | Grounded, focused, low-anxiety | Urgent, alarmist, gamified noise |
| Transparent | Explain *why* a task is ranked #1 | Black-box "AI magic" claims |
| Student-first | Treat plan as a helpful suggestion | Rigid, guilt-tripping, punishing |
| Honest | Show only real user data; label samples clearly | Fake metrics, invented testimonials |

### Tone Examples
- **Dashboard hero**: "Here is your calm plan for today — based on deadlines, credits, and where you want extra practice."
- **Empty state**: "No deadlines yet. Add your first exam or assignment to generate today's plan."
- **Overdue list**: "Past due — handle these first or update their dates."
- **Error state**: "Couldn't save that task. Check the title and due date, then try again."
- **Reminders note**: "In-app alerts highlight tasks due within 3 days. Export `.ics` files to add alerts to your phone calendar."

### Prohibited Terms
Avoid: *AI-powered*, *revolutionary*, *guaranteed grades*, *push notifications*, *seamless synergy*.

---

## 5. Spacing, Grid & Motion

- **Base grid**: 8px spacing rhythm (`4px` micro step allowed inside chips/badges).
- **Layout grid**: 12 columns desktop (`>= 1024px`), 8 columns tablet (`>= 768px`), 4 columns mobile (`< 768px`).
- **Radius**: Cards `16px`, buttons/inputs `10px`, modals/slide-overs `16px`, badges/pills `9999px`.
- **Motion**: 150–250ms ease-out transitions; `transform` & `opacity` only; full `prefers-reduced-motion` support.
