export const PROFILE_MODULE_META = {
  key: 'profile',
  name: 'Candidate Profile Builder',
  owner: 'Team Member 3',
  mission: 'Build a production-ready 14-section candidate profile with dynamic completeness, live Supabase sync, CV upload, and Talent Check integration.',
};

export const SKILL_CATEGORIES = [
  { code: 'DSA', label: 'Data Structures & Algorithms' },
  { code: 'COD', label: 'Coding & Implementation' },
  { code: 'OOD', label: 'Object-Oriented Design' },
  { code: 'APTI', label: 'Aptitude & Reasoning' },
  { code: 'COMM', label: 'Communication & Soft Skills' },
  { code: 'AI', label: 'Artificial Intelligence & ML' },
  { code: 'CLOUD', label: 'Cloud Architecture & DevOps' },
  { code: 'SQL', label: 'Databases & SQL' },
  { code: 'SWE', label: 'Software Engineering Principles' },
  { code: 'SYSD', label: 'System Design & Distributed Systems' },
  { code: 'NETW', label: 'Networking & Security' },
  { code: 'OS', label: 'Operating Systems' },
  { code: 'OTHER', label: 'Other Domain Expertise' },
];

export const CONFIDENCE_LEVELS = ['High', 'Medium', 'Low'];

export const SKILL_SOURCES = ['Resume', 'Manual', 'Hackathon'];

export const HACKATHON_RESULTS = ['Winner', 'Finalist', 'Participant'];

export const DEFAULT_PROFILE_DATA = {
  name: '',
  email: '',
  phone: '',
  location: '',
  education: '',
  cgpa: '',
  graduation_year: '',
  links: {
    github: '',
    linkedin: '',
    portfolio: ''
  },
  skills: [],
  soft_skills: [],
  languages_spoken: [],
  projects: [],
  hackathons: [],
  internships: [],
  certifications: [],
  achievements: [],
  preferred_roles: [],
  cv_file: '',
  profile_completeness: 0
};

export const SECTION_KEYS = {
  PERSONAL_INFO: 'personal_info',
  ACADEMIC_INFO: 'academic_info',
  PROFESSIONAL_LINKS: 'professional_links',
  TECHNICAL_SKILLS: 'technical_skills',
  SOFT_SKILLS: 'soft_skills',
  LANGUAGES: 'languages',
  PROJECTS: 'projects',
  HACKATHONS: 'hackathons',
  INTERNSHIPS: 'internships',
  CERTIFICATIONS: 'certifications',
  ACHIEVEMENTS: 'achievements',
  PREFERRED_ROLES: 'preferred_roles',
  RESUME: 'resume',
  SUMMARY: 'summary',
};
