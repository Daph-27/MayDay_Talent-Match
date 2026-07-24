import { useState, useCallback } from 'react';
import { COMPANIES } from '../data/companyExpectations';
import { TalentCheckService } from '../services/TalentCheckService';

export function useTalentCheck() {
  const [profile, setProfile]           = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [result, setResult]             = useState(null);
  const [loading, setLoading]           = useState(false);
  const [running, setRunning]           = useState(false);
  const [error, setError]               = useState(null);

  // Load profile on first mount (once)
  const loadProfile = useCallback(async () => {
    setLoading(true);
    try {
      const p = await TalentCheckService.getProfile();
      setProfile(p);
    } catch (e) {
      setError('Failed to load profile data.');
    } finally {
      setLoading(false);
    }
  }, []);

  const runCheck = useCallback(async () => {
    if (!profile) return;
    setRunning(true);
    setError(null);
    try {
      const res = await TalentCheckService.runCheck(profile, selectedCompany);
      setResult(res);
    } catch (e) {
      setError('Assessment failed. Please try again.');
    } finally {
      setRunning(false);
    }
  }, [profile, selectedCompany]);

  return {
    profile,
    selectedCompany,
    setSelectedCompany,
    result,
    loading,
    running,
    error,
    loadProfile,
    runCheck,
  };
}
