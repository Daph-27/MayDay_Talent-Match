# Resume Import Feature - Integration Guide

## Overview
Candidates can now automatically import parsed resume data into their profile. The system:
1. **Transforms** resume data to profile schema
2. **Auto-categorizes** skills (DSA, COD, OOD, AI, CLOUD, SQL, etc.)
3. **Deduplicates** skills intelligently
4. **Shows a preview** before applying changes
5. **Preserves existing data** (only fills empty fields)

## Data Flow

```
ResumeModule parses CV
    ↓
resume.service.analyzeResume(file)
    ↓
Resume data stored in ResumeContext.resume
    ↓
ProfileForm renders "📄 Import Resume" button (if resume available)
    ↓
User clicks Import → Modal shows preview
    ↓
Preview shows: skills to merge, projects/internships to add, name/email to fill
    ↓
User confirms → importResumeIntoProfile() executed
    ↓
Form state updates with merged data
    ↓
User saves → Profile saved to localStorage + ProfileContext
```

## New Service Functions in `src/services/profile.service.js`

### `transformResumeToProfile(resumeData)`
Converts flat resume format to profile schema.

**Input:** Resume object from resume.service.analyzeResume()
```js
{
  candidateName: "John Doe",
  email: "john@example.com",
  skills: ["React", "Python", "SQL"],
  education: [{ institution: "MIT", degree: "BS Computer Science" }],
  projects: [{ name: "MyApp", description: "...", technologies: ["React"] }],
  internships: [{ company: "Google", role: "SWE Intern", description: "..." }],
  yearsExperience: 2
}
```

**Output:** Profile-formatted object
```js
{
  name: "John Doe",
  email: "john@example.com",
  education: "BS Computer Science from MIT",
  skills: [
    { skill_name: "React", category_code: "SWE", confidence: "medium", proficiency_level: 6, ... },
    { skill_name: "Python", category_code: "COD", ... },
    { skill_name: "SQL", category_code: "SQL", ... }
  ],
  projects: [
    { title: "MyApp", description: "...", tech_used: ["React"] }
  ],
  internships: [
    { role: "SWE Intern", org: "Google", description: "..." }
  ]
}
```

### Skill Category Auto-Detection
Patterns are matched against skill names:
- **DSA**: algorithm, tree, graph, sort, search, data structure
- **COD**: python, java, c++, javascript, golang, rust, ruby, php, swift
- **OOD**: oop, design pattern, uml, solid
- **APTI**: quantitative, aptitude, puzzle, logic
- **COMM**: presentation, communication, public speaking, writing, leadership
- **AI**: ai, machine learning, ml, deep learning, neural, nlp, tensorflow, pytorch, keras, sklearn
- **CLOUD**: aws, azure, gcp, docker, kubernetes, cloud, devops, ci/cd
- **SQL**: sql, database, mongodb, postgres, mysql, redis, firestore, dynamo
- **SWE**: react, vue, angular, node, express, django, spring, fastapi, web, frontend, backend, fullstack
- **SYSD**: system design, architecture, microservice, scaling, load balance, concurrency
- **NETW**: network, http, rest, graphql, socket, protocol, api
- **OS**: operating system, os, linux, windows, process, thread, memory, cache
- **OTHER**: anything else

### `mergeSkills(existingSkills, incomingSkills)`
Deduplicates by skill_name (case-insensitive), keeps higher proficiency/confidence.

### `importResumeIntoProfile(existingProfile, resumeData)`
Merges resume into profile:
- **Basic fields** (name, email, education): Only fills if empty
- **Skills**: Merges with deduplication
- **Projects/Internships**: Appends new ones (dedup by title/role)

## New Hook in `src/modules/CandidateProfileModule/hooks/useResumeImport.js`

```js
const { hasResume, resume, getImportPreview, importResume, loading } = useResumeImport();

// hasResume: boolean - whether resume data is available
// resume: object - raw resume data from ResumeContext
// getImportPreview(existingProfile) → returns preview object with:
//   - newSkills: skills to be added/merged
//   - newProjects: projects to be added
//   - newInternships: internships to be added
//   - nameWillUpdate, emailWillUpdate, educationWillUpdate: booleans
// importResume(existingProfile) → merges and returns updated profile
// loading: boolean - import in progress
```

## ProfileForm Integration

### Import Button (Header)
```jsx
{hasResume && (
  <Button onClick={() => setShowImportModal(true)}>
    📄 Import Resume
  </Button>
)}
```

### Import Modal
Shows preview of changes in color-coded cards:
- 🔵 **Blue**: Name, email, education updates
- 🟢 **Green**: Skills with categories (merged)
- 🟣 **Purple**: New projects
- 🟠 **Orange**: New internships

User can:
- Preview all changes
- Cancel and return
- Confirm to apply merge

### After Import
- Form state updates with merged data
- Profile completeness % updates
- Success message shown
- User can edit further or save immediately

## Testing the Feature

1. **Resume Module** should populate `ResumeContext.resume` when parsing a CV
2. **Profile Module** will automatically show the import button
3. Click import → preview modal appears
4. Confirm → form fills with resume data
5. Save → profile persists

## Example Workflow

```js
// Resume Module parses CV
const resumeData = await resume.service.analyzeResume(cvFile);
setResume(resumeData); // Stores in ResumeContext

// Profile Module detects resume data available
// User clicks "📄 Import Resume" button
// Modal shows:
//   ✓ Will add name: Ananya Rao
//   ✓ Will add email: ananya@example.com
//   ✓ Will merge 5 skills: React (SWE), Python (COD), SQL (SQL), ...
//   ✓ Will add 1 project: E-commerce Platform
//   ✓ Will add 1 internship: SWE Intern at Google

// User confirms import
// Form state updates with all data
// User reviews and saves
```

## Notes
- Skill source is always tagged as "resume" for imported skills
- Existing manual/hackathon skills are preserved
- If skill name matches (case-insensitive), proficiency/confidence is merged (keeping higher)
- Projects/internships are appended (no deduplication by default, but checks for exact matches)
- Basic fields only update if empty in existing profile
