import { useCallback, useState } from 'react';
import * as profileService from '@/services/profile.service';

export function useProfileSave() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const save = useCallback(async (profileData) => {
    setLoading(true);
    setError(null);
    try {
      const saved = await profileService.saveProfile(profileData);
      return saved;
    } catch (err) {
      setError(err?.message || 'Failed to save profile');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const load = useCallback(async (candidateId) => {
    setLoading(true);
    setError(null);
    try {
      const loaded = await profileService.loadProfile(candidateId);
      return loaded;
    } catch (err) {
      setError(err?.message || 'Failed to load profile');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { save, load, loading, error };
}
