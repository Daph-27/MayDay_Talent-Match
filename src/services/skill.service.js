export async function runSkillMatch(candidateId, jdId) {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ candidateId, jdId, matchScore: 0, matchedSkills: [], missingSkills: [] }), 500)
  );
}
