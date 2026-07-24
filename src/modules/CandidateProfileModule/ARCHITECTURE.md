# Candidate Profile Module - Complete Architecture

## Module Structure

```
src/modules/CandidateProfileModule/
├── components/
│   └── ProfileForm.jsx                    # Main UI component
├── hooks/
│   ├── useProfileForm.js                  # Form state management
│   ├── useProfileSave.js                  # Save/load via service
│   └── useResumeImport.js                 # Resume import logic
├── index.jsx                              # Module entry (default export)
├── types.js                               # JSDoc type definitions
├── placeholder.jsx                        # Legacy placeholder
├── constants.js                           # Module metadata
├── README.md                              # Module contract
└── RESUME_IMPORT_GUIDE.md                 # Resume integration guide
```

## Component Hierarchy

```
ProfileForm (default export from index.jsx)
├── useProfileForm()
│   └── State: name, email, links, skills[], projects[], hackathons[], 
│            internships[], certifications[], soft_skills[], languages[],
│            achievements[], preferred_roles[], cv_file
│   └── Methods: updateBasicField, updateLink, add/update/remove for each section,
│               updateTagArray, setCVFile, validate()
│
├── useProfileSave()
│   └── Calls profile.service.js
│   └── Methods: save(profile), load(id)
│   └── State: loading, error
│
└── useResumeImport()
    └── Reads ResumeContext.resume
    └── Calls profile.service functions
    └── Methods: getImportPreview(existingProfile), importResume(existingProfile)
```

## Data Flow: Save Profile

```
ProfileForm
    ↓
handleSave() validates profile
    ↓
useProfileSave.save(form.profile)
    ↓
profile.service.saveProfile(profileData)
    ├─ Calculates completeness
    ├─ Adds savedAt timestamp
    └─ Saves to localStorage
    ↓
Returns saved profile with metadata
    ↓
saveToContext(saved) — stores in ProfileContext
    ↓
Profile now accessible to other modules via useProfile()
```

## Data Flow: Import Resume

```
ResumeModule
    ↓
resume.service.analyzeResume(file)
    ↓
ResumeContext.setResume(parsed)
    ↓
ProfileForm detects hasResume = true
    ↓
User clicks "📄 Import Resume" → showImportModal = true
    ↓
getImportPreview(form.profile)
    ↓
transformResumeToProfile(resume) — converts to profile schema
    ↓
Returns preview object showing changes
    ↓
Modal displays color-coded preview
    ↓
User clicks "Confirm Import"
    ↓
importResume(form.profile)
    ├─ importResumeIntoProfile(profile, resume)
    ├─ mergeSkills(existing, incoming) — deduplicates
    └─ Returns merged profile
    ↓
handleImportResume() updates form state
    ├─ Updates name, email, education
    ├─ Adds/updates skills
    ├─ Adds projects
    └─ Adds internships
    ↓
Form now shows all merged data
    ↓
User can edit further or click Save
```

## Context Integration

### ProfileContext.jsx (Updated)
Exposes:
- `profile` — current saved profile
- `saveProfile(data)` — async save
- `loadProfile(id)` — async load
- `loading` — loading state

**Usage by other modules:**
```js
const { profile } = useProfile();
// Read candidate's skills, projects, etc. for matching
```

### ResumeContext.jsx (Existing)
Exposes:
- `resume` — parsed resume data
- `setResume(data)` — set resume data

## Service Layer

### profile.service.js
- `saveProfile(profileData)` — persist to localStorage
- `loadProfile(id)` — retrieve from localStorage
- `mergeSkills(existing, incoming)` — deduplication logic
- `calculateProfileCompleteness(data)` — 0-1 score
- `transformResumeToProfile(resumeData)` — convert resume schema to profile
- `importResumeIntoProfile(existing, resume)` — merge with dedup

## Form Sections

1. **Basic Details** — name*, email*, phone, location, education, CGPA, graduation year
2. **Links** — GitHub, LinkedIn, Portfolio
3. **Technical Skills*** — repeatable rows
   - skill_name, category_code (auto-categorized on import)
   - evidence, confidence (low|medium|high)
   - proficiency_level (1-10), years_experience, source (resume|manual|hackathon)
4. **Projects** — repeatable: title, description, tech_used
5. **Hackathons** — repeatable: name, result, description
6. **Internships** — repeatable: role, org, description
7. **Certifications** — repeatable: name, issuer, year
8. **Soft Skills & Languages** — tag arrays with badge display
9. **Achievements & Preferred Roles** — tag arrays with badge display
10. **CV Upload** — file selection via UploadCard

\* = required for save

## Skill Auto-Categorization (on import)

Resume skill "React" is categorized as **SWE**
Resume skill "Python" is categorized as **COD**
Resume skill "System Design" is categorized as **SYSD**
Resume skill "Communication" is categorized as **COMM**

## Key Features

### Form Validation
✓ Name required
✓ Email required + valid format
✓ At least 1 skill required
✓ Shows inline error messages

### Profile Completeness
Weighted calculation (0-1 scale):
- name: 1 point
- email: 1 point
- skills: 2 points (highest weighted)
- phone: 0.5 points
- location: 0.5 points
- education: 0.5 points
- cgpa: 0.5 points
- projects: 1 point each
- hackathons: 1 point each
- internships: 1 point each
- certifications: 1 point each
- links (github/linkedin/portfolio): 0.3 points each
- soft_skills: 0.5 points
- languages: 0.5 points
- cv_file: 1 point

### Resume Import Preview
Shows color-coded cards before applying:
- Blue: Basic field updates
- Green: Skill merges with categories
- Purple: New projects
- Orange: New internships

Explains deduplication logic and that existing data won't be overwritten.

## Repo Rules Compliance

✅ Module exports ONE default component from index.jsx
✅ No imports from other src/modules/* folders
✅ Data shared via ProfileContext and profile.service.js only
✅ Reuses UI primitives: Card, Button, Badge, ProgressBar, UploadCard, SectionHeader, Dialog
✅ PascalCase components, one per file, default export
✅ Hooks as useThing.js
✅ All module code contained in CandidateProfileModule/
✅ Ready for Tailwind v4 CSS variables

## Cross-Module Integration

### TalentCheck Module
Can read candidate profile via:
```js
const { profile } = useProfile();
// Access: profile.skills, profile.name, etc.
```

### SkillMatch Module
Can read candidate profile and JD for matching:
```js
const { profile } = useProfile();
const { jd } = useJD();
// Match profile.skills against jd.required_skills
```

### ResumeModule
Populates ResumeContext when parsing CV:
```js
const { resume } = useResume();
const { setResume } = useResume();
// Profile Module automatically detects resume and shows import button
```

## localStorage Persistence

Key format: `profile_{candidateId}`

Example:
```js
localStorage.getItem('profile_candidate_1')
// Returns:
{
  "name": "Ananya Rao",
  "email": "ananya@example.com",
  "skills": [...],
  "profile_completeness": 0.75,
  "savedAt": 1690000000000
}
```

## Future Enhancements

- [ ] Backend API integration (replace localStorage)
- [ ] Cloud file upload for CV (currently in-memory)
- [ ] Skill verification badges
- [ ] Resume comparison view
- [ ] Import from LinkedIn (API)
- [ ] Batch skill bulk-edit
- [ ] Skill endorsement system
