/**
 * Local snapshot of 3 companies' expected skill bars across all 12 RADIX skillsets.
 * Score = the minimum score (0–100) a candidate should have to be considered "ready".
 * "Ready" threshold: candidate weighted score >= 70
 */
export const RADIX_SKILLSETS = [
  { code: 'DSA',   label: 'Data Structures & Algorithms' },
  { code: 'COD',   label: 'Coding & Implementation' },
  { code: 'OOD',   label: 'Object-Oriented Design' },
  { code: 'APTI',  label: 'Aptitude & Reasoning' },
  { code: 'COMM',  label: 'Communication & Soft Skills' },
  { code: 'AI',    label: 'AI & Machine Learning' },
  { code: 'CLOUD', label: 'Cloud Architecture & DevOps' },
  { code: 'SQL',   label: 'Databases & SQL' },
  { code: 'SWE',   label: 'Software Engineering Principles' },
  { code: 'SYSD',  label: 'System Design' },
  { code: 'NETW',  label: 'Networking & Security' },
  { code: 'OS',    label: 'Operating Systems' },
];

export const COMPANIES = [
  {
    id: 'google',
    name: 'Google',
    tagline: 'Search, Ads, Cloud & AI',
    domain: 'Software Engineering / AI',
    logo: 'G',
    color: '#4285F4',
    readiness_threshold: 72,
    // Per-skillset bar (0-100) — minimum expected from candidate
    bars: {
      DSA:   90,
      COD:   85,
      OOD:   75,
      APTI:  80,
      COMM:  65,
      AI:    70,
      CLOUD: 60,
      SQL:   65,
      SWE:   80,
      SYSD:  80,
      NETW:  55,
      OS:    65,
    }
  },
  {
    id: 'stripe',
    name: 'Stripe',
    tagline: 'Payments & Financial Infrastructure',
    domain: 'Backend / Full Stack Engineering',
    logo: 'S',
    color: '#635BFF',
    readiness_threshold: 68,
    bars: {
      DSA:   70,
      COD:   90,
      OOD:   80,
      APTI:  65,
      COMM:  70,
      AI:    50,
      CLOUD: 75,
      SQL:   85,
      SWE:   85,
      SYSD:  75,
      NETW:  60,
      OS:    55,
    }
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    tagline: 'Cloud, Productivity & Enterprise',
    domain: 'Cloud / Systems / Full Stack',
    logo: 'M',
    color: '#00A4EF',
    readiness_threshold: 65,
    bars: {
      DSA:   75,
      COD:   80,
      OOD:   85,
      APTI:  70,
      COMM:  70,
      AI:    65,
      CLOUD: 80,
      SQL:   70,
      SWE:   85,
      SYSD:  70,
      NETW:  65,
      OS:    70,
    }
  }
];
