import { useState, useEffect, useRef, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/contexts/AuthContext';
import { profileSchema } from '../schemas/profileSchema';
import { ProfileService } from '../services/ProfileService';
import { calculateProfileCompleteness } from '../utils/completenessCalculator';
import { DEFAULT_PROFILE_DATA } from '../constants';

export function useCandidateProfile() {
  const { user } = useAuth();
  const userId = user?.id || 'demo-user';

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  // Section collapse state (default section 1 and 4 open)
  const [openSections, setOpenSections] = useState({
    1: true,
    4: true,
    13: true,
    14: true
  });

  const toggleSection = (sectionNumber) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionNumber]: !prev[sectionNumber],
    }));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const methods = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: DEFAULT_PROFILE_DATA,
    mode: 'onChange',
  });

  const { reset, watch, handleSubmit, formState: { errors, isDirty } } = methods;

  const watchedData = watch();
  const completenessInfo = calculateProfileCompleteness(watchedData);

  // Load existing profile from Supabase on mount
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const loadedData = await ProfileService.getProfile(userId);
        if (isMounted && loadedData) {
          // Pre-populate name & email from user context if blank
          if (!loadedData.name && user?.name) loadedData.name = user.name;
          if (!loadedData.email && user?.email) loadedData.email = user.email;

          reset(loadedData);
        }
      } catch (err) {
        console.error('Error loading profile:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();
    return () => { isMounted = false; };
  }, [userId, user, reset]);

  // Save profile trigger
  const saveProfile = useCallback(async (dataToSave) => {
    setIsSaving(true);
    try {
      const data = dataToSave || methods.getValues();
      const savedResult = await ProfileService.saveProfile(userId, data);
      reset(savedResult, { keepValues: true });
      showToast('Profile and Talent Check saved successfully to Supabase!', 'success');
    } catch (err) {
      console.error('Error saving profile:', err);
      showToast('Failed to save profile: ' + (err.message || 'Error occurred'), 'error');
    } finally {
      setIsSaving(false);
    }
  }, [userId, methods, reset]);

  // Handle Resume Upload
  const handleUploadResume = async (file) => {
    setIsSaving(true);
    try {
      const cvFileUrl = await ProfileService.uploadResume(userId, file);
      if (cvFileUrl) {
        methods.setValue('cv_file', cvFileUrl, { shouldDirty: true, shouldValidate: true });
        const updatedValues = methods.getValues();
        await saveProfile(updatedValues);
        showToast('Resume uploaded and profile updated!', 'success');
      }
    } catch (err) {
      console.error('Resume upload error:', err);
      showToast('Failed to upload resume', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Remove Resume
  const handleRemoveResume = async () => {
    methods.setValue('cv_file', '', { shouldDirty: true, shouldValidate: true });
    const updatedValues = methods.getValues();
    await saveProfile(updatedValues);
    showToast('Resume removed from profile', 'success');
  };

  // Export JSON payload
  const handleExportJson = () => {
    const data = methods.getValues();
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `candidate_profile_${userId}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Profile JSON exported successfully!', 'success');
  };

  return {
    methods,
    loading,
    isSaving,
    isDirty,
    errors,
    openSections,
    completenessInfo,
    toast,
    setToast,
    toggleSection,
    saveProfile: handleSubmit(saveProfile),
    handleUploadResume,
    handleRemoveResume,
    handleExportJson,
  };
}
