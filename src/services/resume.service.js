export async function analyzeResume(file) {
  return new Promise((resolve) =>
    setTimeout(
      () => resolve({ resumeId: 'mock-resume-1', candidateName: '', skills: [], education: [], projects: [], yearsExperience: 0 }),
      400
    )
  );
}

export async function getResumeById(resumeId) {
  return new Promise((resolve) => setTimeout(() => resolve(null), 200));
}
