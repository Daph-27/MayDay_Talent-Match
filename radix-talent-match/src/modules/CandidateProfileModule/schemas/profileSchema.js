import { z } from 'zod';
import { SKILL_CATEGORIES, CONFIDENCE_LEVELS, SKILL_SOURCES, HACKATHON_RESULTS } from '../constants';

const categoryCodes = SKILL_CATEGORIES.map(c => c.code);

export const skillSchema = z.object({
  skill_name: z.string().min(1, 'Skill name is required'),
  category_code: z.string().min(1, 'Category code is required'),
  evidence: z.string().optional().default(''),
  confidence: z.enum(['High', 'Medium', 'Low']).default('High'),
  proficiency_level: z.number().min(1).max(5).default(3),
  years_experience: z.number().min(0).default(1),
  source: z.enum(['Resume', 'Manual', 'Hackathon']).default('Manual'),
});

export const projectSchema = z.object({
  title: z.string().min(1, 'Project title is required'),
  description: z.string().optional().default(''),
  technologies_used: z.array(z.string()).default([]),
});

export const hackathonSchema = z.object({
  hackathon_name: z.string().min(1, 'Hackathon name is required'),
  result: z.enum(['Winner', 'Finalist', 'Participant']).default('Participant'),
  description: z.string().optional().default(''),
});

export const internshipSchema = z.object({
  role: z.string().min(1, 'Role is required'),
  organization: z.string().min(1, 'Organization is required'),
  description: z.string().optional().default(''),
});

export const certificationSchema = z.object({
  certification_name: z.string().min(1, 'Certification name is required'),
  issuer: z.string().min(1, 'Issuer is required'),
  year: z.string().optional().default(''),
});

export const linksSchema = z.object({
  github: z.string().optional().default(''),
  linkedin: z.string().optional().default(''),
  portfolio: z.string().optional().default(''),
});

export const profileSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional().default(''),
  location: z.string().optional().default(''),
  education: z.string().optional().default(''),
  cgpa: z.string().optional().default(''),
  graduation_year: z.string().optional().default(''),
  links: linksSchema.default({ github: '', linkedin: '', portfolio: '' }),
  skills: z.array(skillSchema).default([]),
  soft_skills: z.array(z.string()).default([]),
  languages_spoken: z.array(z.string()).default([]),
  projects: z.array(projectSchema).default([]),
  hackathons: z.array(hackathonSchema).default([]),
  internships: z.array(internshipSchema).default([]),
  certifications: z.array(certificationSchema).default([]),
  achievements: z.array(z.string()).default([]),
  preferred_roles: z.array(z.string()).default([]),
  cv_file: z.string().optional().default(''),
  profile_completeness: z.number().min(0).max(100).default(0),
});
