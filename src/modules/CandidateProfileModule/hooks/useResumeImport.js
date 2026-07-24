import { useCallback, useState } from 'react';
import { useResume } from '@/contexts/ResumeContext';
import * as profileService from '@/services/profile.service';

export function useResumeImport() {
  const { resume } = useResume();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const getImportPreview = useCallback((existingProfile) => {
    if (!resume) return null;

    const transformed = profileService.transformResumeToProfile(resume);
    if (!transformed) return null;

    // Show what would be added/merged
    return {
      newSkills: transformed.skills,
      newProjects: transformed.projects,
      newInternships: transformed.internships,
      nameWillUpdate: !existingProfile?.name && transformed.name,
      emailWillUpdate: !existingProfile?.email && transformed.email,
      educationWillUpdate: !existingProfile?.education && transformed.education,
      fullTransformed: transformed,
    };
  }, [resume]);

  const importResume = useCallback((existingProfile) => {
    if (!resume || !existingProfile) return null;

    setLoading(true);
    try {
      const merged = profileService.importResumeIntoProfile(existingProfile, resume);
      setPreview(null);
      return merged;
    } finally {
      setLoading(false);
    }
  }, [resume]);

  return {
    hasResume: !!resume,
    resume,
    getImportPreview,
    importResume,
    loading,
  };
}
