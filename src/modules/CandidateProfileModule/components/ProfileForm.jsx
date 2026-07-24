import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import UploadCard from '@/components/ui/UploadCard';
import SectionHeader from '@/components/ui/SectionHeader';
import Dialog from '@/components/ui/Dialog';
import { useProfile } from '@/contexts/ProfileContext';
import { useProfileForm } from '../hooks/useProfileForm';
import { useResumeImport } from '../hooks/useResumeImport';
import { useResumeAutoFill } from '../hooks/useResumeAutoFill';
import { useProfileCompleteness } from '../hooks/useProfileCompleteness';
import SkillCategoryCoverage from './SkillCategoryCoverage';
import SkillValidationHints from './SkillValidationHints';

const SKILL_CATEGORIES = [
  'DSA', 'COD', 'OOD', 'APTI', 'COMM', 'AI', 'CLOUD', 'SQL', 'SWE', 'SYSD', 'NETW', 'OS', 'OTHER'
];

const HACKATHON_RESULTS = ['participant', 'finalist', 'winner'];
const CONFIDENCE_LEVELS = ['low', 'medium', 'high'];
const SKILL_SOURCES = ['resume', 'manual', 'hackathon'];

export default function ProfileForm() {
  const { activeProfile, saveActiveProfile, loading: ctxLoading, error: ctxError } = useProfile();
  const form = useProfileForm(activeProfile);
  const { hasResume, importResume, getImportPreview, loading: importLoading } = useResumeImport();
  const { hasResumeAvailable, resumeData, triggerAutoFill } = useResumeAutoFill(form.profile, null);
  const completeness = useProfileCompleteness(form.profile);
  const [message, setMessage] = useState('');
  const [showImportModal, setShowImportModal] = useState(false);

  useEffect(() => {
    if (activeProfile) {
      Object.keys(activeProfile).forEach(key => {
        if (key in form.profile) {
          form.updateBasicField(key, activeProfile[key]);
        }
      });
    }
  }, []);

  // Handle CV file upload - trigger auto-fill if resume data is available
  const handleCVUpload = (files) => {
    form.setCVFile(files[0]);
    // Check if resume data is available and auto-trigger import modal
    if (resumeData) {
      setShowImportModal(true);
    }
  };

  const handleImportResume = () => {
    const merged = importResume(form.profile);
    if (merged) {
      // Apply merged data to form by updating directly
      if (merged.name && !form.profile.name) form.updateBasicField('name', merged.name);
      if (merged.email && !form.profile.email) form.updateBasicField('email', merged.email);
      if (merged.education && !form.profile.education) form.updateBasicField('education', merged.education);
      
      // Update skills array
      if (merged.skills && merged.skills.length > 0) {
        merged.skills.forEach((skill, idx) => {
          if (idx < form.profile.skills.length) {
            // Update existing skill
            Object.keys(skill).forEach(key => {
              form.updateSkill(idx, key, skill[key]);
            });
          } else {
            // Add new skill
            form.addSkill();
            Object.keys(skill).forEach(key => {
              form.updateSkill(idx, key, skill[key]);
            });
          }
        });
      }

      // Add projects
      if (merged.projects && merged.projects.length > form.profile.projects.length) {
        const startIdx = form.profile.projects.length;
        merged.projects.slice(startIdx).forEach((proj, relIdx) => {
          form.addProject();
          const idx = startIdx + relIdx;
          form.updateProject(idx, 'title', proj.title);
          form.updateProject(idx, 'description', proj.description);
          form.updateProject(idx, 'tech_used', proj.tech_used);
        });
      }

      // Add internships
      if (merged.internships && merged.internships.length > form.profile.internships.length) {
        const startIdx = form.profile.internships.length;
        merged.internships.slice(startIdx).forEach((intership, relIdx) => {
          form.addInternship();
          const idx = startIdx + relIdx;
          form.updateInternship(idx, 'role', intership.role);
          form.updateInternship(idx, 'org', intership.org);
          form.updateInternship(idx, 'description', intership.description);
        });
      }

      setMessage('Resume imported successfully!');
      setTimeout(() => setMessage(''), 3000);
      setShowImportModal(false);
    }
  };

  const handleSave = async () => {
    if (!form.validate()) return;

    try {
      // Transform form.profile to match Supabase schema
      const profileData = {
        full_name: form.profile.name, // Map form field to Supabase column
        email: form.profile.email,
        phone: form.profile.phone,
        education: form.profile.education,
        skills: form.profile.skills,
        projects: form.profile.projects,
        certifications: form.profile.certifications,
        cv_file: form.profile.cv_file,
        // Optional fields
        bio: form.profile.bio,
        github: form.profile.links?.github || null,
        linkedin: form.profile.links?.linkedin || null,
        portfolio: form.profile.links?.portfolio || null,
        preferred_role: form.profile.preferred_role || null,
      };

      // Save to Supabase via context
      await saveActiveProfile(profileData);
      setMessage('Profile saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Save error:', err);
      setMessage(`Failed to save profile: ${err.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Build Your Profile</h1>
          <p className="text-gray-600 mb-4">
            Create a comprehensive profile showcasing your skills, experience, and achievements.
          </p>
        </div>
        {hasResume && (
          <Button
            onClick={() => setShowImportModal(true)}
            className="bg-green-600 text-white whitespace-nowrap"
            disabled={importLoading}
          >
            {importLoading ? 'Importing...' : '📄 Import Resume'}
          </Button>
        )}
      </div>

      {/* Progress */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Profile Completeness</span>
          <span className="text-sm font-semibold">
            {completeness.percentage}%
            {completeness.isComplete && ' ✓'}
          </span>
        </div>
        <ProgressBar value={completeness.percentage} />
        {completeness.isEmpty && (
          <p className="text-xs text-gray-500 mt-2">Start filling in your details to build your profile</p>
        )}
        {completeness.percentage > 0 && completeness.percentage < 50 && (
          <p className="text-xs text-gray-600 mt-2">Good start! Keep adding more information to strengthen your profile.</p>
        )}
        {completeness.percentage >= 50 && completeness.percentage < 90 && (
          <p className="text-xs text-gray-600 mt-2">You're making great progress! Fill in a few more sections.</p>
        )}
        {completeness.isComplete && (
          <p className="text-xs text-green-600 mt-2">Excellent! Your profile is nearly complete. Ready to save!</p>
        )}
      </Card>

      {/* Message */}
      {message && (
        <Card className={`p-4 ${message.includes('Failed') ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'}`}>
          {message}
        </Card>
      )}

      {/* Context Error Display */}
      {ctxError && (
        <Card className="p-4 bg-red-50 text-red-800">
          Error: {ctxError}
        </Card>
      )}

      {/* Basic Details Section */}
      <Card className="p-6">
        <SectionHeader title="Basic Details" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name *
              {form.errors.name && <span className="text-red-600 ml-1">{form.errors.name}</span>}
            </label>
            <input
              type="text"
              value={form.profile.name}
              onChange={(e) => form.updateBasicField('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Email *
              {form.errors.email && <span className="text-red-600 ml-1">{form.errors.email}</span>}
            </label>
            <input
              type="email"
              value={form.profile.email}
              onChange={(e) => form.updateBasicField('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              type="tel"
              value={form.profile.phone}
              onChange={(e) => form.updateBasicField('phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="+1 234 567 8900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              type="text"
              value={form.profile.location}
              onChange={(e) => form.updateBasicField('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="San Francisco, CA"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Education</label>
            <input
              type="text"
              value={form.profile.education}
              onChange={(e) => form.updateBasicField('education', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="B.Tech Computer Science"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">CGPA</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={form.profile.cgpa}
              onChange={(e) => form.updateBasicField('cgpa', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="8.5"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Graduation Year</label>
            <input
              type="number"
              min="2020"
              max={new Date().getFullYear() + 5}
              value={form.profile.graduation_year}
              onChange={(e) => form.updateBasicField('graduation_year', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>
      </Card>

      {/* Links Section */}
      <Card className="p-6">
        <SectionHeader title="Links" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">GitHub</label>
            <input
              type="url"
              value={form.profile.links.github}
              onChange={(e) => form.updateLink('github', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="https://github.com/username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">LinkedIn</label>
            <input
              type="url"
              value={form.profile.links.linkedin}
              onChange={(e) => form.updateLink('linkedin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="https://linkedin.com/in/username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Portfolio</label>
            <input
              type="url"
              value={form.profile.links.portfolio}
              onChange={(e) => form.updateLink('portfolio', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="https://yourportfolio.com"
            />
          </div>
        </div>
      </Card>

      {/* Skills Section */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <SectionHeader title="Technical Skills *" />
          {form.errors.skills && <span className="text-red-600 text-sm">{form.errors.skills}</span>}
        </div>
        
        {/* Skill Category Coverage View */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <SkillCategoryCoverage skills={form.profile.skills} />
        </div>

        {/* Skill Validation Hints */}
        <SkillValidationHints skills={form.profile.skills} />

        <div className="space-y-4">
          {form.profile.skills.map((skill, idx) => (
            <div key={idx} className="border border-gray-200 p-4 rounded-lg space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Skill Name</label>
                  <input
                    type="text"
                    value={skill.skill_name}
                    onChange={(e) => form.updateSkill(idx, 'skill_name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., React, Python"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    value={skill.category_code}
                    onChange={(e) => form.updateSkill(idx, 'category_code', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    {SKILL_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Evidence</label>
                <textarea
                  value={skill.evidence}
                  onChange={(e) => form.updateSkill(idx, 'evidence', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Describe your experience with this skill"
                  rows="2"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Confidence</label>
                  <select
                    value={skill.confidence}
                    onChange={(e) => form.updateSkill(idx, 'confidence', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    {CONFIDENCE_LEVELS.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Proficiency (1-10)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={skill.proficiency_level}
                    onChange={(e) => form.updateSkill(idx, 'proficiency_level', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Years Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    step="0.5"
                    value={skill.years_experience}
                    onChange={(e) => form.updateSkill(idx, 'years_experience', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Source</label>
                  <select
                    value={skill.source}
                    onChange={(e) => form.updateSkill(idx, 'source', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    {SKILL_SOURCES.map(src => (
                      <option key={src} value={src}>{src}</option>
                    ))}
                  </select>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => form.removeSkill(idx)}
                className="text-red-600"
              >
                Remove Skill
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => form.addSkill()}>
            + Add Skill
          </Button>
        </div>
      </Card>

      {/* Projects Section */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <SectionHeader title="Projects" />
        </div>
        <div className="space-y-4">
          {form.profile.projects.map((project, idx) => (
            <div key={idx} className="border border-gray-200 p-4 rounded-lg space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Project Title</label>
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => form.updateProject(idx, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., E-commerce Platform"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={project.description}
                  onChange={(e) => form.updateProject(idx, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Describe the project"
                  rows="2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Technologies Used</label>
                <input
                  type="text"
                  value={project.tech_used.join(', ')}
                  onChange={(e) => form.updateProject(idx, 'tech_used', e.target.value.split(',').map(t => t.trim()))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="React, Node.js, MongoDB (comma-separated)"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => form.removeProject(idx)}
                className="text-red-600"
              >
                Remove Project
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => form.addProject()}>
            + Add Project
          </Button>
        </div>
      </Card>

      {/* Hackathons Section */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <SectionHeader title="Hackathons" />
        </div>
        <div className="space-y-4">
          {form.profile.hackathons.map((hackathon, idx) => (
            <div key={idx} className="border border-gray-200 p-4 rounded-lg space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Hackathon Name</label>
                  <input
                    type="text"
                    value={hackathon.name}
                    onChange={(e) => form.updateHackathon(idx, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., HackMIT 2024"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Result</label>
                  <select
                    value={hackathon.result}
                    onChange={(e) => form.updateHackathon(idx, 'result', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    {HACKATHON_RESULTS.map(result => (
                      <option key={result} value={result}>{result}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={hackathon.description}
                  onChange={(e) => form.updateHackathon(idx, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="What did you build?"
                  rows="2"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => form.removeHackathon(idx)}
                className="text-red-600"
              >
                Remove Hackathon
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => form.addHackathon()}>
            + Add Hackathon
          </Button>
        </div>
      </Card>

      {/* Internships Section */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <SectionHeader title="Internships" />
        </div>
        <div className="space-y-4">
          {form.profile.internships.map((internship, idx) => (
            <div key={idx} className="border border-gray-200 p-4 rounded-lg space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Role</label>
                  <input
                    type="text"
                    value={internship.role}
                    onChange={(e) => form.updateInternship(idx, 'role', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., Frontend Developer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Organization</label>
                  <input
                    type="text"
                    value={internship.org}
                    onChange={(e) => form.updateInternship(idx, 'org', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., Google"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={internship.description}
                  onChange={(e) => form.updateInternship(idx, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Describe your responsibilities and achievements"
                  rows="2"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => form.removeInternship(idx)}
                className="text-red-600"
              >
                Remove Internship
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => form.addInternship()}>
            + Add Internship
          </Button>
        </div>
      </Card>

      {/* Certifications Section */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <SectionHeader title="Certifications" />
        </div>
        <div className="space-y-4">
          {form.profile.certifications.map((cert, idx) => (
            <div key={idx} className="border border-gray-200 p-4 rounded-lg space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Certification Name</label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => form.updateCertification(idx, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., AWS Solutions Architect"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Issuer</label>
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => form.updateCertification(idx, 'issuer', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="e.g., Amazon"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Year</label>
                  <input
                    type="number"
                    min="2000"
                    max={new Date().getFullYear()}
                    value={cert.year}
                    onChange={(e) => form.updateCertification(idx, 'year', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => form.removeCertification(idx)}
                className="text-red-600"
              >
                Remove Certification
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={() => form.addCertification()}>
            + Add Certification
          </Button>
        </div>
      </Card>

      {/* Soft Skills & Languages */}
      <Card className="p-6">
        <SectionHeader title="Soft Skills & Languages" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Soft Skills</label>
            <input
              type="text"
              value={form.profile.soft_skills.join(', ')}
              onChange={(e) => form.updateTagArray('soft_skills', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="Leadership, Communication, Problem Solving (comma-separated)"
            />
            <div className="mt-2 flex flex-wrap gap-1">
              {form.profile.soft_skills.map((skill, idx) => (
                <Badge key={idx}>{skill}</Badge>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Languages Spoken</label>
            <input
              type="text"
              value={form.profile.languages_spoken.join(', ')}
              onChange={(e) => form.updateTagArray('languages_spoken', e.target.value.split(',').map(l => l.trim()).filter(Boolean))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="English, Spanish, Mandarin (comma-separated)"
            />
            <div className="mt-2 flex flex-wrap gap-1">
              {form.profile.languages_spoken.map((lang, idx) => (
                <Badge key={idx}>{lang}</Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Achievements & Preferred Roles */}
      <Card className="p-6">
        <SectionHeader title="Achievements & Preferred Roles" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Achievements</label>
            <input
              type="text"
              value={form.profile.achievements.join(', ')}
              onChange={(e) => form.updateTagArray('achievements', e.target.value.split(',').map(a => a.trim()).filter(Boolean))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="Award-winning project, Published research (comma-separated)"
            />
            <div className="mt-2 flex flex-wrap gap-1">
              {form.profile.achievements.map((ach, idx) => (
                <Badge key={idx} variant="secondary">{ach}</Badge>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Preferred Roles</label>
            <input
              type="text"
              value={form.profile.preferred_roles.join(', ')}
              onChange={(e) => form.updateTagArray('preferred_roles', e.target.value.split(',').map(r => r.trim()).filter(Boolean))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="Full Stack Developer, Frontend Engineer (comma-separated)"
            />
            <div className="mt-2 flex flex-wrap gap-1">
              {form.profile.preferred_roles.map((role, idx) => (
                <Badge key={idx} variant="secondary">{role}</Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* CV Upload */}
      <Card className="p-6">
        <SectionHeader title="CV / Resume Upload" />
        <UploadCard
          accept=".pdf,.doc,.docx"
          onFilesSelected={handleCVUpload}
          description="Upload your CV in PDF or Word format"
        />
        {form.profile.cv_file && (
          <div className="mt-3 text-sm text-gray-600">
            Selected: {form.profile.cv_file.name || 'CV File'}
          </div>
        )}
        {resumeData && !form.profile.cv_file && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded text-sm">
            ℹ️ Resume data available. Upload your CV to auto-fill matching fields.
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-end pt-4">
        <Button variant="outline">Clear All</Button>
        <Button
          onClick={handleSave}
          disabled={ctxLoading}
          className="bg-blue-600 text-white"
        >
          {ctxLoading ? 'Saving...' : 'Save Profile'}
        </Button>
      </div>

      {/* Import Resume Modal */}
      <Dialog 
        open={showImportModal} 
        onClose={() => setShowImportModal(false)}
        title="Import from Resume"
        className="max-w-2xl"
      >
        {(() => {
          const preview = getImportPreview(form.profile);
          if (!preview) {
            return <p className="text-gray-600">No resume data available</p>;
          }

          return (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {preview.nameWillUpdate && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  ✓ Will add name: <strong>{preview.fullTransformed.name}</strong>
                </div>
              )}
              {preview.emailWillUpdate && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  ✓ Will add email: <strong>{preview.fullTransformed.email}</strong>
                </div>
              )}
              {preview.educationWillUpdate && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  ✓ Will add education: <strong>{preview.fullTransformed.education}</strong>
                </div>
              )}

              {preview.newSkills.length > 0 && (
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <p className="font-medium mb-2">
                    ✓ Will merge {preview.newSkills.length} skill{preview.newSkills.length !== 1 ? 's' : ''}:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {preview.newSkills.map((skill, idx) => (
                      <Badge key={idx} className="bg-green-600">
                        {skill.skill_name} ({skill.category_code})
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {preview.newProjects.length > 0 && (
                <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                  <p className="font-medium mb-2">
                    ✓ Will add {preview.newProjects.length} project{preview.newProjects.length !== 1 ? 's' : ''}:
                  </p>
                  <ul className="text-sm space-y-1">
                    {preview.newProjects.map((proj, idx) => (
                      <li key={idx}>• {proj.title || 'Untitled'}</li>
                    ))}
                  </ul>
                </div>
              )}

              {preview.newInternships.length > 0 && (
                <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                  <p className="font-medium mb-2">
                    ✓ Will add {preview.newInternships.length} internship{preview.newInternships.length !== 1 ? 's' : ''}:
                  </p>
                  <ul className="text-sm space-y-1">
                    {preview.newInternships.map((intership, idx) => (
                      <li key={idx}>• {intership.role} at {intership.org}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="text-sm text-gray-600 italic">
                Existing data won't be overwritten. Skills will be merged intelligently, deduplicating by name.
              </p>

              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setShowImportModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleImportResume}
                  disabled={importLoading}
                  className="bg-green-600 text-white"
                >
                  {importLoading ? 'Importing...' : 'Confirm Import'}
                </Button>
              </div>
            </div>
          );
        })()}
      </Dialog>
    </div>
  );
}
