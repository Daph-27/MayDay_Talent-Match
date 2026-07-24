/**
 * Placeholder service for the JD Module. Swap the mock resolution for a
 * real API/LLM call — the function signatures are the contract other
 * modules and pages code against.
 */
export async function analyzeJD(file) {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ jdId: 'mock-jd-1', title: '', company: '', skills: [], technologies: [] }), 400)
  );
}

export async function getJDById(jdId) {
  return new Promise((resolve) => setTimeout(() => resolve(null), 200));
}
