import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import * as profileService from '@/services/profile.service';
import { useAuth } from './AuthContext';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const { user } = useAuth();
  const [activeProfile, setActiveProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load profile on mount if user is authenticated
  useEffect(() => {
    if (!user?.id) return; // No user, no profile to load

    loadProfile(user.id);
  }, [user?.id]);

  const loadProfile = useCallback(async (userId) => {
    setLoading(true);
    setError(null);
    try {
      const profile = await profileService.getProfile(userId);
      setActiveProfile(profile);
      return profile;
    } catch (err) {
      console.error('Failed to load profile:', err);
      setError(err.message || 'Failed to load profile');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const saveActiveProfile = useCallback(async (profileData) => {
    if (!user?.id) {
      throw new Error('No authenticated user');
    }

    setLoading(true);
    setError(null);
    try {
      const saved = await profileService.saveProfile(user.id, profileData);
      setActiveProfile(saved);
      return saved;
    } catch (err) {
      console.error('Failed to save profile:', err);
      setError(err.message || 'Failed to save profile');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  const updateProfileField = useCallback(
    async (fieldName, value) => {
      if (!user?.id) {
        throw new Error('No authenticated user');
      }

      setError(null);
      try {
        const updated = await profileService.updateProfileField(user.id, fieldName, value);
        setActiveProfile(updated);
        return updated;
      } catch (err) {
        console.error('Failed to update profile field:', err);
        setError(err.message || 'Failed to update profile');
        throw err;
      }
    },
    [user?.id]
  );

  const value = {
    activeProfile,
    setActiveProfile,
    saveActiveProfile,
    loadProfile,
    updateProfileField,
    loading,
    error,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
