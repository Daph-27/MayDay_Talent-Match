/**
 * Single source of truth for sidebar navigation + route paths.
 * Update here and both the Sidebar and Router stay in sync.
 */
export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: 'grid' },
  { key: 'jd-analysis', label: 'JD Analysis', path: '/dashboard/jd-analysis', icon: 'file-search' },
  { key: 'resume-analysis', label: 'Resume Analysis', path: '/dashboard/resume-analysis', icon: 'file-text' },
  { key: 'profile', label: 'Candidate Profile', path: '/dashboard/profile', icon: 'user' },
  { key: 'talent-check', label: 'Talent Check', path: '/dashboard/talent-check', icon: 'shield-check' },
  { key: 'skill-match', label: 'Skill Match', path: '/dashboard/skill-match', icon: 'target' },
  { key: 'results', label: 'Results', path: '/dashboard/results', icon: 'bar-chart' },
  { key: 'settings', label: 'Settings', path: '/settings', icon: 'settings' },
];

export const RADIX_SKILLSETS = [
  'Coding', 'DSA', 'OOD', 'Aptitude', 'Communication', 'AI',
  'Cloud', 'SQL', 'SWE', 'System Design', 'Networking', 'OS',
];
