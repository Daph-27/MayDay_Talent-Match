# RADIX Talent Match

A production-ready foundation for the RADIX Talent Match hackathon project —
built so five developers can each build one module in parallel and plug it
in without touching the shared layout, routing, or design system.

> **This repo does not implement any module's logic.** JD Analysis, Resume
> Analysis, Candidate Profile, Talent Check, and Skill Match are all
> placeholders. Everything else — auth flow, dashboard, module pages, results
> screen, design system — is real and finished.

## Tech stack

React · Vite · Tailwind CSS v4 · React Router v6

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
```

## Project architecture

```
src/
  components/
    layout/        Navbar, Sidebar, AppLayout, Footer
    ui/             Shared design-system primitives (Button, Card, Badge, ...)
    results/        Widgets used only by the Results page
  contexts/         AuthContext, ResumeContext, JDContext, ProfileContext, ResultContext
  modules/          The five independent, isolated feature modules (see below)
  pages/            Route-level pages (Login, Dashboard, module pages, Results, Settings, 404)
  routes/           AppRoutes.jsx (lazy-loaded routes), ProtectedRoute.jsx
  services/         One placeholder service per module - swap mocks for real API calls
  types/            JSDoc shape definitions shared across modules
  mock/             Mock data used by the Dashboard and Results page
  constants/        NAV_ITEMS, RADIX_SKILLSETS
  styles/           index.css - the design system (@theme tokens)
  utils/            cn() class-merging helper
```

## How each developer integrates their module

Each module lives in `src/modules/<YourModule>/` and exports **exactly one**
default component from `index.jsx`. That is the only file the rest of the app
imports - `src/pages/<YourModule>Page.jsx` renders `<YourModule />` inside a
shared `IntegrationContainer`.

To integrate your real feature:

1. Build your implementation inside your module's folder - use
   `hooks/` and `components/` for anything internal to your module.
2. When it's ready, open `placeholder.jsx` and replace the JSX between the
   `// TEAM INTEGRATION START` / `// TEAM INTEGRATION END` comments with your
   real component, or point `index.jsx` at a new file entirely.
3. Read and write data through your module's service file in
   `src/services/` (e.g. `jd.service.js`) instead of calling APIs directly
   from components, so other modules can consume your output through a
   stable interface.
4. Use the shape described in your module's `types.js` as your data
   contract with the rest of the app.

**Never modify:** `src/components/layout/`, `src/routes/AppRoutes.jsx`,
`src/pages/ModulePage.jsx`, or another team's folder under `src/modules/`.

**Do modify:** your own `src/modules/<YourModule>/` folder freely, and reuse
anything in `src/components/ui/` (`Button`, `Card`, `UploadCard`, `Badge`,
`ProgressBar`, `EmptyState`, `Skeleton`, `Dialog`, etc.) instead of building
new primitives.

## The five modules

| # | Module | Owner | Route | Mission |
|---|---|---|---|---|
| 1 | JD Module | Team Member 1 | `/dashboard/jd-analysis` | Extract structured skills/technologies from a JD |
| 2 | Resume Module | Team Member 2 | `/dashboard/resume-analysis` | Extract skills, education, projects from a resume |
| 3 | Candidate Profile Module | Team Member 3 | `/dashboard/profile` | Full candidate profile builder with save/load |
| 4 | Talent Check Module | Team Member 4 | `/dashboard/talent-check` | Compare a profile against a company's 12-skillset bar |
| 5 | Skill Match Module | Team Member 5 | `/dashboard/skill-match` | Match a profile/resume against one specific JD |

Each module folder also has its own `README.md` with mission, input/output,
and integration notes specific to that role.

## No cross-module dependencies

Modules must never import from one another (`src/modules/A` importing from
`src/modules/B` is not allowed). If Module A's output feeds Module B, pass it
through a shared context (`src/contexts/`) or a service function
(`src/services/`) - never a direct import.

## Design system

All shared tokens (color, type, radius, shadow, motion) live in
`src/styles/index.css` under `@theme`. Reuse the CSS variables
(`var(--color-primary-500)`, `var(--radius-lg)`, etc.) instead of hardcoding
new values, so every module automatically matches the same visual language.

## Coding conventions

- Components: `PascalCase.jsx`, one component per file, default export.
- Hooks: `useThing.js`, one hook per file.
- Module-internal code stays inside that module's folder; only genuinely
  reusable UI goes in `src/components/ui/`.
- Prefer the shared `cn()` helper (`src/utils/cn.js`) over string
  concatenation for conditional class names.
