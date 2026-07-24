import { RADIX_SKILLSETS } from '../data/companyExpectations';

/**
 * Deterministic scoring engine.
 * Converts a candidate's raw profile into per-skillset scores (0–100)
 * that can then be compared against any company's expectation bar.
 *
 * FUTURE: Replace this entire class with an AI-backed service
 * (Gemini / OpenAI) without touching the UI layer.
 */
export class TalentScoringService {

  /**
   * Returns { [categoryCode]: score } for all 12 RADIX skillsets.
   */
  static computeCandidateScores(profile = {}) {
    const skills       = Array.isArray(profile.skills)        ? profile.skills        : [];
    const projects     = Array.isArray(profile.projects)      ? profile.projects      : [];
    const hackathons   = Array.isArray(profile.hackathons)    ? profile.hackathons    : [];
    const internships  = Array.isArray(profile.internships)   ? profile.internships   : [];
    const certs        = Array.isArray(profile.certifications) ? profile.certifications : [];
    const softSkills   = Array.isArray(profile.soft_skills)   ? profile.soft_skills   : [];
    const languages    = Array.isArray(profile.languages_spoken) ? profile.languages_spoken : [];

    // Helper: extract skills for a given RADIX category code
    const catSkills = (code) => skills.filter(s => s.category_code === code);

    // Helper: average proficiency (1–5) → 0–100 for a set of skills
    const avgProfScore = (arr) => {
      if (arr.length === 0) return 0;
      const avg = arr.reduce((sum, s) => sum + (Number(s.proficiency_level) || 3), 0) / arr.length;
      return Math.round((avg / 5) * 100);
    };

    // --- Per-skillset scoring ---

    // DSA — skills + hackathon wins
    const dsaBase = avgProfScore(catSkills('DSA'));
    const hackBonus = Math.min(20, hackathons.filter(h => h.result === 'Winner' || h.result === 'Finalist').length * 10);
    const DSA = Math.min(100, dsaBase + hackBonus);

    // COD — coding skills + projects as proof
    const codBase = avgProfScore(catSkills('COD'));
    const projBonus = Math.min(20, projects.length * 7);
    const COD = Math.min(100, Math.max(codBase, 30) + projBonus);

    // OOD — OOD skills
    const OOD = Math.max(avgProfScore(catSkills('OOD')), catSkills('SWE').length > 0 ? 40 : 0);

    // APTI — manual/cognitive skills + any hackathon participation
    const APTI = Math.min(100, avgProfScore(catSkills('APTI')) + Math.min(30, hackathons.length * 10));

    // COMM — soft skills, languages, professional links
    let COMM = 0;
    COMM += Math.min(40, softSkills.length * 8);
    COMM += Math.min(20, languages.length * 10);
    COMM += profile.links?.linkedin  ? 20 : 0;
    COMM += profile.links?.portfolio ? 20 : 0;
    COMM = Math.min(100, COMM);

    // AI — AI-tagged skills + certifications mentioning ML/AI
    const aiBase = avgProfScore(catSkills('AI'));
    const aiCertBonus = Math.min(20, certs.filter(c =>
      /ai|ml|machine|tensor|deep/i.test(c.certification_name + ' ' + c.issuer)
    ).length * 10);
    const AI = Math.min(100, aiBase + aiCertBonus);

    // CLOUD — cloud skills + cloud certs
    const cloudBase = avgProfScore(catSkills('CLOUD'));
    const cloudCertBonus = Math.min(20, certs.filter(c =>
      /aws|azure|gcp|cloud|kubernetes|docker/i.test(c.certification_name + ' ' + c.issuer)
    ).length * 10);
    const CLOUD = Math.min(100, cloudBase + cloudCertBonus);

    // SQL — SQL skills + projects with DB tech
    const sqlBase = avgProfScore(catSkills('SQL'));
    const dbProjBonus = Math.min(20, projects.filter(p =>
      (p.technologies_used || []).some(t => /sql|postgres|mysql|mongo|redis|dynamo/i.test(t))
    ).length * 8);
    const SQL = Math.min(100, Math.max(sqlBase, 20) + dbProjBonus);

    // SWE — SWE skills + internships
    const sweBase = avgProfScore(catSkills('SWE'));
    const internBonus = Math.min(30, internships.length * 15);
    const SWE = Math.min(100, Math.max(sweBase, 30) + internBonus);

    // SYSD — system design skills + projects showing scale
    const sysdBase = avgProfScore(catSkills('SYSD'));
    const scaleBonus = Math.min(20, projects.filter(p =>
      /scale|distributed|microservice|kafka|queue|cache|load/i.test(p.description)
    ).length * 10);
    const SYSD = Math.min(100, sysdBase + scaleBonus);

    // NETW — networking skills
    const NETW = Math.max(avgProfScore(catSkills('NETW')), 20);

    // OS — OS skills
    const OS = Math.max(avgProfScore(catSkills('OS')), 20);

    return { DSA, COD, OOD, APTI, COMM, AI, CLOUD, SQL, SWE, SYSD, NETW, OS };
  }

  /**
   * Compare candidate scores against a company's bar.
   * Returns per-skillset result rows + weighted overall readiness score.
   */
  static compareWithCompany(candidateScores, company) {
    const bars = company.bars;

    const skillsetResults = RADIX_SKILLSETS.map(({ code, label }) => {
      const candidate = candidateScores[code] || 0;
      const expected  = bars[code] || 0;
      const gap       = expected - candidate;   // positive = shortfall, negative = surplus
      const status    = gap <= 0 ? 'met' : gap <= 15 ? 'close' : 'gap';
      return { code, label, candidate, expected, gap, status };
    });

    // Weighted overall readiness — all skillsets equally weighted
    const totalExpected = RADIX_SKILLSETS.reduce((sum, { code }) => sum + (bars[code] || 0), 0);
    const totalCandidate = RADIX_SKILLSETS.reduce((sum, { code }) => sum + (candidateScores[code] || 0), 0);
    const overallScore = totalExpected > 0
      ? Math.round((totalCandidate / totalExpected) * 100)
      : 0;

    const isReady = overallScore >= company.readiness_threshold;
    const metCount = skillsetResults.filter(r => r.status === 'met').length;
    const gapCount = skillsetResults.filter(r => r.status === 'gap').length;

    return {
      skillsetResults,
      overallScore,
      isReady,
      threshold: company.readiness_threshold,
      metCount,
      gapCount,
    };
  }
}
