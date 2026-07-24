# Talent Check Module

**Owner:** Team Member 4
**Route:** `/dashboard/talent-check`

## Mission
One button that compares a candidate's profile against a company's expected
bar across all 12 RADIX skillsets, and shows the gap — a readiness score and
a per-skillset breakdown.

## Contract
- Export **one** default component from `index.jsx`.
- No imports from other `src/modules/*` folders.
- Consume a saved profile (from Candidate Profile Module) plus a selected
  company via `src/services/talent.service.js`.
- Decide early what "ready" means numerically (threshold vs. weighted score)
  — that's a design decision that changes what the UI shows.

## Folder contents
- `index.jsx` — public entry point
- `placeholder.jsx` — current placeholder UI
- `types.js` — JSDoc shape for `TalentCheckResult`
- `constants.js` — module metadata
- `hooks/`, `components/` — module-internal code
