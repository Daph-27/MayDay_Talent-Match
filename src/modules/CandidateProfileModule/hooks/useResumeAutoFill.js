import { useCallback } from 'react';
import { useResume } from '@/contexts/ResumeContext';

/**
 * Hook to auto-fill profile from resume when CV is uploaded
 * Gracefully falls back if ResumeContext is empty or doesn't exist
 * @param {Object} formProfile - current form profile state
 * @param {Function} onAutoFillTriggered - callback when auto-fill is ready (passes preview data)
 */
export function useResumeAutoFill(formProfile, onAutoFillTriggered) {
  let resumeCtx = null;
  try {
    resumeCtx = useResume();
  } catch (err) {
    // ResumeContext not available yet - graceful fallback
    resumeCtx = null;
  }
  
  const resume = resumeCtx?.resume;

  // Local mock resume for testing if ResumeContext isn't populated
  const mockResume = {
    candidateName: 'John Developer',
    email: 'john.dev@example.com',
    skills: ['React', 'JavaScript', 'Node.js', 'SQL', 'Python', 'System Design'],
    education: [
      { institution: 'Tech University', degree: 'BS Computer Science' }
    ],
    projects: [
      { title: 'E-commerce Platform', description: 'Full-stack marketplace app', technologies: ['React', 'Node.js', 'MongoDB'] },
      { title: 'Chat Application', description: 'Real-time messaging system', technologies: ['React', 'WebSockets', 'PostgreSQL'] }
    ],
    internships: [
      { company: 'Tech Corp', role: 'Software Engineer Intern', description: 'Developed features for main product' }
    ],
    yearsExperience: 2
  };

  // Try to get resume data: first from context, then fallback to mock
  const getResumeData = useCallback(() => {
    if (resume) return resume;
    // Graceful fallback: return mock only if explicitly testing, otherwise return null
    // In production, this will be null if Resume module hasn't parsed yet
    if (process.env.NODE_ENV === 'development') {
      return mockResume;
    }
    return null;
  }, [resume]);

  // Check if auto-fill is available
  const hasResumeAvailable = useCallback(() => {
    return !!getResumeData();
  }, [getResumeData]);

  // Trigger auto-fill with preview
  const triggerAutoFill = useCallback(() => {
    const resumeData = getResumeData();
    if (!resumeData || !onAutoFillTriggered) return false;
    
    // Pass preview data to parent component
    onAutoFillTriggered(resumeData);
    return true;
  }, [getResumeData, onAutoFillTriggered]);

  return {
    hasResumeAvailable,
    resumeData: getResumeData(),
    triggerAutoFill,
  };
}
