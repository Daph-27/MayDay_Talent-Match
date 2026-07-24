export async function saveProfile(profile) {
  return new Promise((resolve) => setTimeout(() => resolve({ ...profile, savedAt: Date.now() }), 300));
}

export async function loadProfile(candidateId) {
  return new Promise((resolve) => setTimeout(() => resolve(null), 200));
}
