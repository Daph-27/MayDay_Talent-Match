# JD Module

**Owner:** Team Member 1
**Route:** `/dashboard/jd-analysis`

## Mission
Given a JD (PDF or Word), extract a structured list of the skills and technologies
it requires, mapped onto the 12 RADIX skill categories plus any named technologies.

## Contract
- Export **one** default component from `index.jsx`. That is the only file the
  app imports (`src/pages/JDAnalysisPage.jsx` → `@/modules/JDModule`).
- Do not import from any other module in `src/modules/*`.
- Shared UI (`Button`, `Card`, `UploadCard`, `Badge`, etc.) lives in
  `src/components/ui` — reuse it instead of building your own primitives.
- Persist/exchange data through `src/services/jd.service.js` and the shape in
  `types.js`, so Resume/Skill Match/Talent Check modules can consume your output.

## Folder contents
- `index.jsx` — public entry point (do not remove the default export contract)
- `placeholder.jsx` — current placeholder UI, replace with your real component
- `types.js` — JSDoc shape for `JDAnalysisResult`
- `constants.js` — module metadata
- `hooks/`, `components/` — put your module-internal code here
