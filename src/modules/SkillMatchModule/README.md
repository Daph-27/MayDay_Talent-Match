# Skill Match Module

**Owner:** Team Member 5
**Route:** `/dashboard/skill-match`

## Mission
Show how well a candidate matches one specific JD (not a company in general,
one actual posting) — a match score, plus which skills matched and which are
missing.

## Contract
- Export **one** default component from `index.jsx`.
- No imports from other `src/modules/*` folders.
- Input is a profile/resume plus one extracted JD skill list from the JD
  Module — go through `src/services/skill.service.js`.
- A score with no explanation is less useful than one that also says what's
  missing — prioritize the gap list over the number.

## Folder contents
- `index.jsx` — public entry point
- `placeholder.jsx` — current placeholder UI
- `types.js` — JSDoc shape for `SkillMatchResult`
- `constants.js` — module metadata
- `hooks/`, `components/` — module-internal code
