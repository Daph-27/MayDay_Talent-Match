# Resume Module

**Owner:** Team Member 2
**Route:** `/dashboard/resume-analysis`

## Mission
Given a resume (PDF or Word), extract key technologies, skills, and technical
signal, plus whatever structured fields you can reliably pull (education,
projects, experience).

## Contract
- Export **one** default component from `index.jsx` — the only file
  `src/pages/ResumeAnalysisPage.jsx` imports.
- No imports from other `src/modules/*` folders.
- Reuse `src/components/ui` primitives (`UploadCard` is built for this flow).
- Write output through `src/services/resume.service.js` using the shape in
  `types.js` so Profile Builder can pre-fill from it.

## Folder contents
- `index.jsx` — public entry point
- `placeholder.jsx` — current placeholder UI
- `types.js` — JSDoc shape for `ResumeAnalysisResult`
- `constants.js` — module metadata
- `hooks/`, `components/` — module-internal code
