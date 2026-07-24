import { supabase } from '@/lib/supabase';

/**
 * Get user's profile from Supabase
 * @param {string} userId - auth.users.id (UUID)
 * @returns {Promise<Object|null>} profile data or null if not found
 */
export async function getProfile(userId) {
  if (!userId) {
    console.warn('getProfile: userId is required');
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      // PGRST116 = no rows found (new user, not yet created)
      if (error.code === 'PGRST116') {
        return null;
      }
      throw error;
    }

    return data;
  } catch (err) {
    console.error('getProfile error:', err);
    throw err;
  }
}

/**
 * Save (upsert) profile to Supabase
 * Automatically recalculates profile_completeness before saving
 * @param {string} userId - auth.users.id (UUID)
 * @param {Object} profileData - profile fields to save
 * @returns {Promise<Object>} saved profile with metadata
 */
export async function saveProfile(userId, profileData) {
  if (!userId) {
    throw new Error('saveProfile: userId is required');
  }

  try {
    // Calculate completeness before saving
    const completeness = calculateProfileCompleteness(profileData);

    // Build the record with only valid columns
    const record = {
      id: userId,
      full_name: profileData.full_name || profileData.name || null,
      email: profileData.email || null,
      phone: profileData.phone || null,
      preferred_role: profileData.preferred_role || null,
      github: profileData.github || null,
      linkedin: profileData.linkedin || null,
      portfolio: profileData.portfolio || null,
      bio: profileData.bio || null,
      education: profileData.education || null,
      skills: profileData.skills || [],
      projects: profileData.projects || [],
      certifications: profileData.certifications || [],
      cv_file: profileData.cv_file || null,
      profile_completeness: completeness,
    };

    // Upsert: insert if not exists, update if exists
    const { data, error } = await supabase
      .from('profiles')
      .upsert(record, { onConflict: 'id' })
      .select()
      .single();

    if (error) throw error;

    return data;
  } catch (err) {
    console.error('saveProfile error:', err);
    throw err;
  }
}

/**
 * Update a single profile field
 * Useful for autosave-as-you-type on individual sections
 * @param {string} userId
 * @param {string} fieldName - column name (e.g., 'full_name', 'email')
 * @param {any} value - new value
 * @returns {Promise<Object>} updated profile
 */
export async function updateProfileField(userId, fieldName, value) {
  if (!userId) {
    throw new Error('updateProfileField: userId is required');
  }

  try {
    const update = { [fieldName]: value };

    // If updating any profile field, recalculate completeness
    // (requires fetching current profile first)
    if (fieldName !== 'profile_completeness') {
      const current = await getProfile(userId);
      if (current) {
        const updated = { ...current, [fieldName]: value };
        update.profile_completeness = calculateProfileCompleteness(updated);
      }
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(update)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;

    return data;
  } catch (err) {
    console.error('updateProfileField error:', err);
    throw err;
  }
}

/**
 * Merge incoming skills (from resume parsing) with existing skills
 * Deduplicates by skill_name (case-insensitive), keeps higher proficiency/confidence
 * @param {Array} existingSkills
 * @param {Array} incomingSkills - from resume parsing, tagged with source: 'resume'
 * @returns {Array} merged skills
 */
export function mergeSkills(existingSkills = [], incomingSkills = []) {
  const merged = [...existingSkills];

  incomingSkills.forEach(incoming => {
    const existingIndex = merged.findIndex(
      s => s.skill_name.toLowerCase() === incoming.skill_name.toLowerCase()
    );

    if (existingIndex >= 0) {
      const existing = merged[existingIndex];
      // Keep the higher proficiency level and confidence
      const proficiencyMap = { low: 1, medium: 2, high: 3 };
      const incomingConfidence = proficiencyMap[incoming.confidence] || 2;
      const existingConfidence = proficiencyMap[existing.confidence] || 2;

      merged[existingIndex] = {
        ...existing,
        proficiency_level: Math.max(
          existing.proficiency_level || 0,
          incoming.proficiency_level || 0
        ),
        confidence: incomingConfidence > existingConfidence ? incoming.confidence : existing.confidence,
        years_experience: Math.max(
          existing.years_experience || 0,
          incoming.years_experience || 0
        ),
      };
    } else {
      merged.push({
        ...incoming,
        source: 'resume',
      });
    }
  });

  return merged;
}


/**
 * Calculate profile completeness (0-100 scale)
 * Pure function — no Supabase call
 * Considers: full_name, email, education, at least 1 skill, at least 1 project, cv_file
 * @param {Object} profileData
 * @returns {number} completeness score 0-100
 */
export function calculateProfileCompleteness(profileData) {
  let score = 0;

  // Basic info: 20 points each
  if (profileData.full_name?.trim()) score += 20;
  if (profileData.email?.trim()) score += 20;

  // Education: 10 points
  if (profileData.education?.trim()) score += 10;

  // Skills: 15 points (at least 1 skill required)
  if (profileData.skills && Array.isArray(profileData.skills) && profileData.skills.length > 0) {
    score += 15;
  }

  // Projects: 15 points (at least 1 project)
  if (profileData.projects && Array.isArray(profileData.projects) && profileData.projects.length > 0) {
    score += 15;

    // Bonus: multiple projects (up to 5 points more)
    if (profileData.projects.length >= 3) {
      score += 5;
    }
  }

  // CV file: 10 points
  if (profileData.cv_file?.trim()) score += 10;

  // Additional fields (bonus points, capped at 100)
  let bonus = 0;
  if (profileData.phone?.trim()) bonus += 5;
  if (profileData.github?.trim() || profileData.linkedin?.trim() || profileData.portfolio?.trim()) bonus += 5;
  if (profileData.certifications && Array.isArray(profileData.certifications) && profileData.certifications.length > 0) bonus += 5;

  return Math.min(score + bonus, 100);
}


/**
 * Transform resume data into profile schema format
 * Maps resume fields to CandidateProfile structure
 * @param {Object} resumeData - from resume.service.analyzeResume()
 * @returns {Object|null} partial profile data ready to merge
 */
export function transformResumeToProfile(resumeData) {
  if (!resumeData) return null;

  // Convert flat skill strings to profile skill objects
  const resumeSkills = (resumeData.skills || []).map(skillName => ({
    skill_name: skillName,
    category_code: inferSkillCategory(skillName),
    evidence: '',
    confidence: 'medium',
    proficiency_level: 6, // default middle ground
    years_experience: resumeData.yearsExperience || 0,
    source: 'resume',
  }));

  // Convert education array
  const educationText = resumeData.education
    ? Array.isArray(resumeData.education)
      ? resumeData.education
          .map(e => `${e.degree || ''} from ${e.institution || ''}`.trim())
          .filter(Boolean)
          .join('; ')
      : String(resumeData.education)
    : '';

  // Convert projects array
  const resumeProjects = (resumeData.projects || []).map(proj => ({
    title: proj.name || proj.title || '',
    description: proj.description || '',
    tech_used: proj.tech_used || proj.technologies || [],
  }));

  // Convert internships array
  const resumeInternships = (resumeData.internships || []).map(internship => ({
    role: internship.role || internship.position || '',
    org: internship.company || internship.organization || '',
    description: internship.description || '',
  }));

  return {
    full_name: resumeData.candidateName || resumeData.name || '',
    email: resumeData.email || '',
    education: educationText,
    skills: resumeSkills,
    projects: resumeProjects,
    internships: resumeInternships,
    years_experience: resumeData.yearsExperience || 0,
  };
}

/**
 * Infer skill category from skill name
 * Simple heuristic-based categorization
 * @param {string} skillName
 * @returns {string} category_code
 */
function inferSkillCategory(skillName) {
  const lower = skillName.toLowerCase();

  // DSA patterns
  if (/algorithm|dsa|tree|graph|sort|search|data structure/i.test(lower)) return 'DSA';
  // COD patterns
  if (/python|java|c\+\+|javascript|golang|rust|ruby|php|swift/i.test(lower)) return 'COD';
  // OOD patterns
  if (/oop|design pattern|uml|solid|ood/i.test(lower)) return 'OOD';
  // APTI (aptitude/problem-solving)
  if (/quantitative|aptitude|puzzle|logic/i.test(lower)) return 'APTI';
  // COMM (communication)
  if (/presentation|communication|public speaking|writing|leadership/i.test(lower)) return 'COMM';
  // AI/ML
  if (/ai|machine learning|ml|deep learning|neural|nlp|tensorflow|pytorch|keras|sklearn/i.test(lower)) return 'AI';
  // CLOUD
  if (/aws|azure|gcp|docker|kubernetes|cloud|devops|ci\/cd/i.test(lower)) return 'CLOUD';
  // SQL/Database
  if (/sql|database|mongodb|postgres|mysql|redis|firestore|dynamo/i.test(lower)) return 'SQL';
  // SWE (Software Engineering/Web)
  if (/react|vue|angular|node|express|django|spring|fastapi|web|frontend|backend|fullstack/i.test(lower)) return 'SWE';
  // SYSD (Systems/Low-level)
  if (/system design|architecture|microservice|scaling|load balance|concurrency/i.test(lower)) return 'SYSD';
  // NETW (Networking)
  if (/network|http|rest|graphql|socket|protocol|api/i.test(lower)) return 'NETW';
  // OS (Operating Systems)
  if (/operating system|os|linux|windows|process|thread|memory|cache/i.test(lower)) return 'OS';

  return 'OTHER';
}

/**
 * Merge resume data into existing profile
 * Uses mergeSkills for deduplication, overwrites basic fields only if empty in profile
 * @param {Object} existingProfile
 * @param {Object} resumeData - from resume.service.analyzeResume()
 * @returns {Object} merged profile
 */
export function importResumeIntoProfile(existingProfile, resumeData) {
  const transformed = transformResumeToProfile(resumeData);
  if (!transformed) return existingProfile;

  return {
    ...existingProfile,
    // Only fill empty basic fields
    full_name: existingProfile.full_name || transformed.full_name,
    email: existingProfile.email || transformed.email,
    education: existingProfile.education || transformed.education,
    // Merge skills (deduplicates, keeps higher proficiency)
    skills: mergeSkills(existingProfile.skills || [], transformed.skills),
    // Merge projects and internships (append, don't deduplicate)
    projects: [
      ...(existingProfile.projects || []),
      ...transformed.projects.filter(p => p.title && !existingProfile.projects?.some(ep => ep.title?.toLowerCase() === p.title.toLowerCase())),
    ],
    internships: [
      ...(existingProfile.internships || []),
      ...transformed.internships.filter(i => i.role && !existingProfile.internships?.some(ei => ei.role?.toLowerCase() === i.role.toLowerCase())),
    ],
  };
}
