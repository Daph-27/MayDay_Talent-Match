import { useMemo } from 'react';

/**
 * Hook to compute live profile completeness score (0-1 scale)
 * Updates reactively as form profile changes
 * 
 * Scoring breakdown:
 * - Basic fields (name, email): 2 points
 * - Contact info (phone, location): 1 point total
 * - Education info (education, cgpa, graduation_year): 1.5 points total
 * - Links (github, linkedin, portfolio): 1 point total
 * - Skills (weighted heavily): 3 points
 * - Projects: 1.5 points
 * - Hackathons: 1 point
 * - Internships: 1 point
 * - Certifications: 1 point
 * - Soft skills & languages: 1 point total
 * - Achievements & preferred roles: 1 point total
 * - CV file: 1 point
 * 
 * Total max: 16 points
 */
export function useProfileCompleteness(profile) {
  const completeness = useMemo(() => {
    if (!profile) return 0;

    let score = 0;

    // Basic fields (2 points)
    if (profile.name?.trim()) score += 1;
    if (profile.email?.trim()) score += 1;

    // Contact info (1 point total)
    const contactFields = [profile.phone?.trim(), profile.location?.trim()];
    const contactFilled = contactFields.filter(Boolean).length;
    score += Math.min(contactFilled * 0.5, 1);

    // Education info (1.5 points total)
    if (profile.education?.trim()) score += 0.5;
    if (profile.cgpa) score += 0.5;
    if (profile.graduation_year) score += 0.5;

    // Links (1 point total)
    const linkFields = [
      profile.links?.github?.trim(),
      profile.links?.linkedin?.trim(),
      profile.links?.portfolio?.trim(),
    ];
    const linksFilled = linkFields.filter(Boolean).length;
    score += Math.min(linksFilled * 0.33, 1);

    // Skills (heavily weighted: 3 points)
    if (profile.skills && profile.skills.length > 0) {
      // Give points based on number of skills with required fields
      const skillsWithDetail = profile.skills.filter(s => 
        s.skill_name?.trim() && s.proficiency_level && s.confidence
      ).length;
      
      if (skillsWithDetail >= 1) score += 1;
      if (skillsWithDetail >= 3) score += 1;
      if (skillsWithDetail >= 5) score += 1;
    }

    // Projects (1.5 points)
    if (profile.projects && profile.projects.length > 0) {
      const projectsWithDetail = profile.projects.filter(p =>
        p.title?.trim() && p.description?.trim()
      ).length;
      
      if (projectsWithDetail >= 1) score += 0.75;
      if (projectsWithDetail >= 2) score += 0.75;
    }

    // Hackathons (1 point)
    if (profile.hackathons && profile.hackathons.length > 0) {
      const hackathonsWithDetail = profile.hackathons.filter(h =>
        h.name?.trim() && h.result
      ).length;
      
      if (hackathonsWithDetail >= 1) score += 1;
    }

    // Internships (1 point)
    if (profile.internships && profile.internships.length > 0) {
      const internshipsWithDetail = profile.internships.filter(i =>
        i.role?.trim() && i.org?.trim()
      ).length;
      
      if (internshipsWithDetail >= 1) score += 1;
    }

    // Certifications (1 point)
    if (profile.certifications && profile.certifications.length > 0) {
      const certificationsWithDetail = profile.certifications.filter(c =>
        c.name?.trim() && c.issuer?.trim()
      ).length;
      
      if (certificationsWithDetail >= 1) score += 1;
    }

    // Soft skills & languages (1 point total)
    const softSkillsFilled = (profile.soft_skills?.length || 0) > 0 ? 1 : 0;
    const languagesFilled = (profile.languages_spoken?.length || 0) > 0 ? 1 : 0;
    const softTotal = Math.min((softSkillsFilled + languagesFilled) * 0.5, 1);
    score += softTotal;

    // Achievements & preferred roles (1 point total)
    const achievementsFilled = (profile.achievements?.length || 0) > 0 ? 1 : 0;
    const rolesFilled = (profile.preferred_roles?.length || 0) > 0 ? 1 : 0;
    const achievementsTotal = Math.min((achievementsFilled + rolesFilled) * 0.5, 1);
    score += achievementsTotal;

    // CV file (1 point)
    if (profile.cv_file) score += 1;

    // Normalize to 0-1 scale (max 16 points)
    return Math.min(score / 16, 1);
  }, [profile]);

  // Return both raw score (0-1) and percentage (0-100)
  return {
    score: completeness,
    percentage: Math.round(completeness * 100),
    isComplete: completeness >= 0.9, // 90%+ considered complete
    isEmpty: completeness === 0,
  };
}
