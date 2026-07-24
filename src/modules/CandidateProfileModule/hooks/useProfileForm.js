import { useState } from 'react';

const emptySkill = () => ({
  skill_name: '',
  category_code: 'OTHER',
  evidence: '',
  confidence: 'medium',
  proficiency_level: 5,
  years_experience: 0,
  source: 'manual',
});

const emptyProject = () => ({
  title: '',
  description: '',
  tech_used: [],
});

const emptyHackathon = () => ({
  name: '',
  result: 'participant',
  description: '',
});

const emptyInternship = () => ({
  role: '',
  org: '',
  description: '',
});

const emptyCertification = () => ({
  name: '',
  issuer: '',
  year: new Date().getFullYear(),
});

export function useProfileForm(initialProfile = null) {
  const [profile, setProfile] = useState(initialProfile || {
    name: '',
    email: '',
    phone: '',
    location: '',
    education: '',
    cgpa: '',
    graduation_year: new Date().getFullYear(),
    links: { github: '', linkedin: '', portfolio: '' },
    skills: [],
    soft_skills: [],
    languages_spoken: [],
    projects: [],
    hackathons: [],
    internships: [],
    certifications: [],
    achievements: [],
    preferred_roles: [],
    cv_file: null,
  });

  const [errors, setErrors] = useState({});

  const updateBasicField = (field, value) => {
    setProfile(p => ({ ...p, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: null }));
  };

  const updateLink = (linkName, value) => {
    setProfile(p => ({
      ...p,
      links: { ...p.links, [linkName]: value }
    }));
  };

  const addSkill = () => {
    setProfile(p => ({ ...p, skills: [...p.skills, emptySkill()] }));
  };

  const updateSkill = (index, field, value) => {
    setProfile(p => ({
      ...p,
      skills: p.skills.map((s, i) => i === index ? { ...s, [field]: value } : s)
    }));
  };

  const removeSkill = (index) => {
    setProfile(p => ({
      ...p,
      skills: p.skills.filter((_, i) => i !== index)
    }));
  };

  const addProject = () => {
    setProfile(p => ({ ...p, projects: [...p.projects, emptyProject()] }));
  };

  const updateProject = (index, field, value) => {
    setProfile(p => ({
      ...p,
      projects: p.projects.map((pr, i) => i === index ? { ...pr, [field]: value } : pr)
    }));
  };

  const removeProject = (index) => {
    setProfile(p => ({
      ...p,
      projects: p.projects.filter((_, i) => i !== index)
    }));
  };

  const addHackathon = () => {
    setProfile(p => ({ ...p, hackathons: [...p.hackathons, emptyHackathon()] }));
  };

  const updateHackathon = (index, field, value) => {
    setProfile(p => ({
      ...p,
      hackathons: p.hackathons.map((h, i) => i === index ? { ...h, [field]: value } : h)
    }));
  };

  const removeHackathon = (index) => {
    setProfile(p => ({
      ...p,
      hackathons: p.hackathons.filter((_, i) => i !== index)
    }));
  };

  const addInternship = () => {
    setProfile(p => ({ ...p, internships: [...p.internships, emptyInternship()] }));
  };

  const updateInternship = (index, field, value) => {
    setProfile(p => ({
      ...p,
      internships: p.internships.map((int, i) => i === index ? { ...int, [field]: value } : int)
    }));
  };

  const removeInternship = (index) => {
    setProfile(p => ({
      ...p,
      internships: p.internships.filter((_, i) => i !== index)
    }));
  };

  const addCertification = () => {
    setProfile(p => ({ ...p, certifications: [...p.certifications, emptyCertification()] }));
  };

  const updateCertification = (index, field, value) => {
    setProfile(p => ({
      ...p,
      certifications: p.certifications.map((c, i) => i === index ? { ...c, [field]: value } : c)
    }));
  };

  const removeCertification = (index) => {
    setProfile(p => ({
      ...p,
      certifications: p.certifications.filter((_, i) => i !== index)
    }));
  };

  const updateTagArray = (field, tags) => {
    setProfile(p => ({ ...p, [field]: tags }));
  };

  const setCVFile = (file) => {
    setProfile(p => ({ ...p, cv_file: file }));
  };

  const validate = () => {
    const newErrors = {};
    if (!profile.name?.trim()) newErrors.name = 'Name is required';
    if (!profile.email?.trim()) newErrors.email = 'Email is required';
    if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!profile.skills || profile.skills.length === 0) {
      newErrors.skills = 'At least 1 skill is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    profile,
    errors,
    updateBasicField,
    updateLink,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    addHackathon,
    updateHackathon,
    removeHackathon,
    addInternship,
    updateInternship,
    removeInternship,
    addCertification,
    updateCertification,
    removeCertification,
    updateTagArray,
    setCVFile,
    validate,
  };
}
