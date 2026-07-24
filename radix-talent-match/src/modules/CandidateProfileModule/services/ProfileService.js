import { supabase } from '@/lib/supabase';
import { calculateProfileCompleteness } from '../utils/completenessCalculator';
import { DEFAULT_PROFILE_DATA } from '../constants';

export class ProfileService {
  /**
   * Load complete candidate profile from Supabase
   */
  static async getProfile(userId) {
    if (!userId || !supabase) {
      return { ...DEFAULT_PROFILE_DATA };
    }

    try {
      // 1. Fetch main profile row
      const { data: profile, error: profileErr } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (profileErr) {
        console.warn('Supabase profiles select warning:', profileErr.message);
      }

      // 2. Fetch child tables in parallel
      const [
        { data: skills },
        { data: projects },
        { data: hackathons },
        { data: internships },
        { data: certifications }
      ] = await Promise.all([
        supabase.from('candidate_skills').select('*').eq('profile_id', userId),
        supabase.from('candidate_projects').select('*').eq('profile_id', userId),
        supabase.from('candidate_hackathons').select('*').eq('profile_id', userId),
        supabase.from('candidate_internships').select('*').eq('profile_id', userId),
        supabase.from('candidate_certifications').select('*').eq('profile_id', userId)
      ]);

      if (!profile && (!skills || skills.length === 0)) {
        return { ...DEFAULT_PROFILE_DATA };
      }

      // Map Schema.txt column names → internal profile shape
      // Schema.txt uses: full_name, github/linkedin/portfolio (flat), profile_completion, preferred_role (text)
      // We normalise to: name, links{}, profile_completeness, preferred_roles[]
      const raw = profile || {};
      const merged = {
        name: raw.full_name || raw.name || '',
        email: raw.email || '',
        phone: raw.phone || '',
        location: raw.location || '',
        education: raw.education || '',
        cgpa: raw.cgpa || '',
        graduation_year: raw.graduation_year || '',
        links: {
          github: raw.github || raw.links?.github || '',
          linkedin: raw.linkedin || raw.links?.linkedin || '',
          portfolio: raw.portfolio || raw.links?.portfolio || ''
        },
        skills: (skills || []).map(s => ({
          skill_name: s.skill_name || '',
          category_code: s.category_code || 'SWE',
          evidence: s.evidence || '',
          confidence: s.confidence || 'High',
          proficiency_level: Number(s.proficiency_level) || 3,
          years_experience: Number(s.years_experience) || 0,
          source: s.source || 'Manual'
        })),
        soft_skills: Array.isArray(raw.soft_skills) ? raw.soft_skills : [],
        languages_spoken: Array.isArray(raw.languages_spoken) ? raw.languages_spoken : [],
        projects: (projects || []).map(p => ({
          title: p.title || '',
          description: p.description || '',
          technologies_used: Array.isArray(p.technologies_used) ? p.technologies_used : []
        })),
        hackathons: (hackathons || []).map(h => ({
          hackathon_name: h.hackathon_name || '',
          result: h.result || 'Participant',
          description: h.description || ''
        })),
        internships: (internships || []).map(i => ({
          role: i.role || '',
          organization: i.organization || '',
          description: i.description || ''
        })),
        certifications: (certifications || []).map(c => ({
          certification_name: c.certification_name || '',
          issuer: c.issuer || '',
          year: c.year || ''
        })),
        achievements: Array.isArray(raw.achievements) ? raw.achievements : [],
        // preferred_role is a single text in Schema.txt — expand to array
        preferred_roles: Array.isArray(raw.preferred_roles)
          ? raw.preferred_roles
          : raw.preferred_role
            ? [raw.preferred_role]
            : [],
        cv_file: raw.cv_file || '',
        // Schema.txt column is profile_completion (integer)
        profile_completeness: Number(raw.profile_completion || raw.profile_completeness) || 0
      };

      const calc = calculateProfileCompleteness(merged);
      merged.profile_completeness = calc.percentage;

      return merged;
    } catch (err) {
      console.error('ProfileService.getProfile error:', err);
      return { ...DEFAULT_PROFILE_DATA };
    }
  }

  /**
   * Save complete candidate profile to Supabase + Update talent_checks table
   */
  static async saveProfile(userId, profileData) {
    if (!userId || !supabase) {
      throw new Error('User ID and Supabase client required to save profile');
    }

    const calc = calculateProfileCompleteness(profileData);
    const completeness = calc.percentage;

    const payload = {
      ...profileData,
      profile_completeness: completeness
    };

    try {
      // 1. Save to profiles table — map internal shape → Schema.txt columns.
      // Schema.txt uses: full_name, github/linkedin/portfolio (flat), profile_completion, preferred_role.
      // profiles.id = auth.users(id) PK so ON CONFLICT 'id' is valid here.
      const profileRow = {
        id: userId,
        full_name: payload.name,
        email: payload.email,
        phone: payload.phone,
        location: payload.location || undefined,
        // Flat link columns in Schema.txt
        github: payload.links?.github || '',
        linkedin: payload.links?.linkedin || '',
        portfolio: payload.links?.portfolio || '',
        // Schema.txt uses a single preferred_role text column
        preferred_role: Array.isArray(payload.preferred_roles) && payload.preferred_roles.length > 0
          ? payload.preferred_roles[0]
          : '',
        // profile_completion is integer in Schema.txt
        profile_completion: completeness,
        updated_at: new Date().toISOString()
      };

      const { error: profileErr } = await supabase
        .from('profiles')
        .upsert([profileRow], { onConflict: 'id' });

      if (profileErr) {
        console.warn('Profiles upsert warning:', profileErr.message);
      }

      // 2. Sync normalized child tables
      // NOTE: ensureTalentCheckRecord is excluded until talent_checks FK integration
      // is confirmed working — talent_checks.user_id references profiles(id) which
      // requires the profile row to exist in auth.users first.
      await Promise.all([
        this.syncSkills(userId, payload.skills),
        this.syncProjects(userId, payload.projects),
        this.syncHackathons(userId, payload.hackathons),
        this.syncInternships(userId, payload.internships),
        this.syncCertifications(userId, payload.certifications),
      ]);

      return payload;
    } catch (err) {
      console.error('ProfileService.saveProfile error:', err);
      return payload;
    }
  }

  /**
   * Sync skills child table
   */
  static async syncSkills(userId, skills = []) {
    try {
      await supabase.from('candidate_skills').delete().eq('profile_id', userId);
      if (skills.length > 0) {
        const rows = skills.map(s => ({
          profile_id: userId,
          skill_name: s.skill_name,
          category_code: s.category_code,
          evidence: s.evidence || '',
          confidence: s.confidence || 'High',
          proficiency_level: s.proficiency_level || 3,
          years_experience: s.years_experience || 0,
          source: s.source || 'Manual'
        }));
        await supabase.from('candidate_skills').insert(rows);
      }
    } catch (err) {
      console.warn('syncSkills notice:', err.message || err);
    }
  }

  /**
   * Sync projects child table
   */
  static async syncProjects(userId, projects = []) {
    try {
      await supabase.from('candidate_projects').delete().eq('profile_id', userId);
      if (projects.length > 0) {
        const rows = projects.map(p => ({
          profile_id: userId,
          title: p.title,
          description: p.description || '',
          technologies_used: p.technologies_used || []
        }));
        await supabase.from('candidate_projects').insert(rows);
      }
    } catch (err) {
      console.warn('syncProjects notice:', err.message || err);
    }
  }

  /**
   * Sync hackathons child table
   */
  static async syncHackathons(userId, hackathons = []) {
    try {
      await supabase.from('candidate_hackathons').delete().eq('profile_id', userId);
      if (hackathons.length > 0) {
        const rows = hackathons.map(h => ({
          profile_id: userId,
          hackathon_name: h.hackathon_name,
          result: h.result || 'Participant',
          description: h.description || ''
        }));
        await supabase.from('candidate_hackathons').insert(rows);
      }
    } catch (err) {
      console.warn('syncHackathons notice:', err.message || err);
    }
  }

  /**
   * Sync internships child table
   */
  static async syncInternships(userId, internships = []) {
    try {
      await supabase.from('candidate_internships').delete().eq('profile_id', userId);
      if (internships.length > 0) {
        const rows = internships.map(i => ({
          profile_id: userId,
          role: i.role,
          organization: i.organization,
          description: i.description || ''
        }));
        await supabase.from('candidate_internships').insert(rows);
      }
    } catch (err) {
      console.warn('syncInternships notice:', err.message || err);
    }
  }

  /**
   * Sync certifications child table
   */
  static async syncCertifications(userId, certifications = []) {
    try {
      await supabase.from('candidate_certifications').delete().eq('profile_id', userId);
      if (certifications.length > 0) {
        const rows = certifications.map(c => ({
          profile_id: userId,
          certification_name: c.certification_name,
          issuer: c.issuer,
          year: c.year || ''
        }));
        await supabase.from('candidate_certifications').insert(rows);
      }
    } catch (err) {
      console.warn('syncCertifications notice:', err.message || err);
    }
  }

  /**
   * Ensure a talent_checks record exists for authenticated user via select-insert/update strategy
   */
  static async ensureTalentCheckRecord(userId) {
    if (!userId || !supabase) return;
    try {
      const { data: existing } = await supabase
        .from('talent_checks')
        .select('id')
        .eq('user_id', userId)
        .limit(1)
        .maybeSingle();

      const payload = {
        user_id: userId,
        company_name: 'General Readiness',
        overall_score: 0,
        technical_score: 0,
        communication_score: 0,
        aptitude_score: 0,
        leadership_score: 0,
        recommendations: []
      };

      if (existing?.id) {
        const { error } = await supabase
          .from('talent_checks')
          .update(payload)
          .eq('id', existing.id);
        if (error) {
          console.warn('talent_checks update notice:', error.message);
        }
      } else {
        const { error } = await supabase
          .from('talent_checks')
          .insert([{ ...payload, id: crypto.randomUUID() }]);
        if (error) {
          console.warn('talent_checks insert notice:', error.message);
        }
      }
    } catch (err) {
      console.warn('ensureTalentCheckRecord warning:', err);
    }
  }


  /**
   * Upload CV file to Supabase Storage bucket 'resumes'
   */
  static async uploadResume(userId, file) {
    if (!file || !supabase) return null;
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId || 'anon'}_${Date.now()}.${fileExt}`;
      const filePath = `cvs/${fileName}`;

      const { data, error } = await supabase.storage
        .from('resumes')
        .upload(filePath, file, { upsert: true });

      if (error) {
        console.warn('Supabase storage upload notice (using mock URL):', error.message);
        return file.name;
      }

      const { data: publicUrlData } = supabase.storage.from('resumes').getPublicUrl(filePath);
      return publicUrlData?.publicUrl || file.name;
    } catch (err) {
      console.warn('CV Upload fallback to filename:', err);
      return file.name;
    }
  }
}
