# Candidate Profile Module

**Owner:** Team Member 3
**Route:** `/dashboard/profile`

## Mission
Let a candidate build a full profile: basic details, skills, hackathons /
internships, certifications, preferred roles, and a CV upload. Ideally
pre-filled from the Resume Module's output.

## Contract
- Export **one** default component from `index.jsx`.
- No imports from other `src/modules/*` folders.
- Get a save/load loop working early (JSON via `src/services/profile.service.js`)
  even with dummy data — Talent Check and Skill Match both depend on it.
- Reuse `src/components/ui` form-adjacent primitives (`Card`, `Button`, `Badge`).

## Folder contents
- `index.jsx` — public entry point
- `placeholder.jsx` — current placeholder UI
- `types.js` — JSDoc shape for `CandidateProfile`
- `constants.js` — module metadata
- `hooks/`, `components/` — module-internal code
