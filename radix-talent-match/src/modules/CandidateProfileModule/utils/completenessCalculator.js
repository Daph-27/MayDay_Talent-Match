/**
 * Pure utility function to compute dynamic profile completeness (0-100%)
 * and per-section breakdown status.
 */
export function calculateProfileCompleteness(data = {}) {
  const sections = {
    personal_info: {
      label: 'Personal Information',
      weight: 15,
      completed: Boolean(data.name && data.email && (data.phone || data.location)),
      score: 0,
    },
    academic_info: {
      label: 'Academic Information',
      weight: 10,
      completed: Boolean(data.education || data.cgpa || data.graduation_year),
      score: 0,
    },
    professional_links: {
      label: 'Professional Links',
      weight: 5,
      completed: Boolean(data.links?.github || data.links?.linkedin || data.links?.portfolio),
      score: 0,
    },
    technical_skills: {
      label: 'Technical Skills',
      weight: 15,
      completed: Array.isArray(data.skills) && data.skills.length > 0,
      score: 0,
    },
    soft_skills: {
      label: 'Soft Skills',
      weight: 5,
      completed: Array.isArray(data.soft_skills) && data.soft_skills.length > 0,
      score: 0,
    },
    languages: {
      label: 'Languages',
      weight: 5,
      completed: Array.isArray(data.languages_spoken) && data.languages_spoken.length > 0,
      score: 0,
    },
    projects: {
      label: 'Projects',
      weight: 15,
      completed: Array.isArray(data.projects) && data.projects.length > 0,
      score: 0,
    },
    hackathons: {
      label: 'Hackathons',
      weight: 5,
      completed: Array.isArray(data.hackathons) && data.hackathons.length > 0,
      score: 0,
    },
    internships: {
      label: 'Internships',
      weight: 5,
      completed: Array.isArray(data.internships) && data.internships.length > 0,
      score: 0,
    },
    certifications: {
      label: 'Certifications',
      weight: 5,
      completed: Array.isArray(data.certifications) && data.certifications.length > 0,
      score: 0,
    },
    achievements: {
      label: 'Achievements',
      weight: 5,
      completed: Array.isArray(data.achievements) && data.achievements.length > 0,
      score: 0,
    },
    preferred_roles: {
      label: 'Preferred Roles',
      weight: 5,
      completed: Array.isArray(data.preferred_roles) && data.preferred_roles.length > 0,
      score: 0,
    },
    resume: {
      label: 'Resume Upload',
      weight: 5,
      completed: Boolean(data.cv_file),
      score: 0,
    },
  };

  let totalScore = 0;
  let completedCount = 0;
  const totalSections = Object.keys(sections).length;

  Object.keys(sections).forEach((key) => {
    if (sections[key].completed) {
      sections[key].score = sections[key].weight;
      totalScore += sections[key].weight;
      completedCount += 1;
    }
  });

  const percentage = Math.min(100, Math.round(totalScore));

  return {
    percentage,
    completedCount,
    totalSections,
    sections,
  };
}
