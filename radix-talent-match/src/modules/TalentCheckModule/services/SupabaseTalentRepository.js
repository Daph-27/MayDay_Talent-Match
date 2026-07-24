import { supabase } from '@/lib/supabase';

export class SupabaseTalentRepository {
  /**
   * Load existing talent check from public.talent_checks
   */
  static async loadResult(userId) {
    if (!userId || !supabase) return null;
    try {
      const { data, error } = await supabase
        .from('talent_checks')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) {
        console.warn('Repository loadResult warning:', error.message);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Repository loadResult error:', err);
      return null;
    }
  }

  /**
   * Save talent check result.
   * Uses SELECT → UPDATE (if exists) or INSERT (if not) because
   * talent_checks.user_id has NO unique constraint in Schema.txt.
   */
  static async upsertResult(userId, assessment) {
    if (!userId || !supabase) return null;
    try {
      // Pack all extended details into the recommendations JSONB column
      // to stay within the existing schema columns from Schema.txt.
      const recommendationsPayload = {
        recommendations_list: assessment.recommendations || [],
        experience_score: assessment.experience_score,
        project_score: assessment.project_score,
        certification_score: assessment.certification_score,
        hackathon_score: assessment.hackathon_score,
        soft_skill_score: assessment.soft_skill_score,
        profile_completion_score: assessment.profile_completion_score,
        career_readiness: assessment.career_readiness,
        learning_roadmap: assessment.learning_roadmap,
        strengths: assessment.strengths,
        weaknesses: assessment.weaknesses,
        missing_skills: assessment.missing_info,
        analysis_version: assessment.analysis_version || '1.0.0'
      };

      const corePayload = {
        user_id: userId,
        company_name: 'General Employability Assessment',
        overall_score: assessment.overall_score,
        technical_score: assessment.technical_score,
        communication_score: assessment.communication_score,
        aptitude_score: assessment.problem_solving_score,
        leadership_score: assessment.leadership_score,
        recommendations: recommendationsPayload,
      };

      // Step 1: Check if a record already exists for this user
      const { data: existing } = await supabase
        .from('talent_checks')
        .select('id')
        .eq('user_id', userId)
        .limit(1)
        .maybeSingle();

      let result;
      if (existing?.id) {
        // Step 2a: Update existing row by its primary key
        const { data, error } = await supabase
          .from('talent_checks')
          .update(corePayload)
          .eq('id', existing.id)
          .select()
          .maybeSingle();

        if (error) {
          console.error('Repository update error:', error.message);
          throw error;
        }
        result = data;
      } else {
        // Step 2b: Insert a fresh row (uuid_generate_v4() default handles id)
        const { data, error } = await supabase
          .from('talent_checks')
          .insert([corePayload])
          .select()
          .maybeSingle();

        if (error) {
          console.error('Repository insert error:', error.message);
          throw error;
        }
        result = data;
      }

      console.log('talent_checks saved successfully for user:', userId);
      return result || corePayload;
    } catch (err) {
      console.error('Repository upsertResult exception:', err);
      throw err;
    }
  }

}
