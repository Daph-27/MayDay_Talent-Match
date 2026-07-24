export async function runTalentCheck(candidateId, companyId) {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ candidateId, companyId, readinessScore: 0, gaps: [] }), 500)
  );
}
