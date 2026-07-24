import { TalentScoringService } from './talentScoringService';
import { MOCK_PROFILE } from '../mock/mockProfile';

/**
 * TalentCheckService — MOCK MODE
 * Profile is loaded from MOCK_PROFILE. No Supabase calls.
 * Once Profile Builder DB integration is complete, swap MOCK_PROFILE
 * for ProfileService.getProfile(userId).
 */
export class TalentCheckService {
  static async getProfile(_userId) {
    await new Promise(r => setTimeout(r, 300));
    return MOCK_PROFILE;
  }

  static async runCheck(profile, company) {
    await new Promise(r => setTimeout(r, 600));
    const candidateScores = TalentScoringService.computeCandidateScores(profile);
    const result = TalentScoringService.compareWithCompany(candidateScores, company);
    return { candidateScores, ...result };
  }
}
