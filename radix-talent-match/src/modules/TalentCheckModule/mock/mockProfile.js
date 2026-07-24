/**
 * MOCK PROFILE DATA
 * Used by TalentCheckModule until the Candidate Profile Builder database integration is complete.
 * Replace this with a real ProfileService.getProfile() call once profiles are being saved correctly.
 */
export const MOCK_PROFILE = {
  name: 'Alex Morgan',
  email: 'alex.morgan@university.edu',
  phone: '+1 (555) 012-3456',
  location: 'San Francisco, CA',
  education: 'B.Tech Computer Science — Stanford University',
  cgpa: '3.8 / 4.0',
  graduation_year: '2026',
  links: {
    github: 'https://github.com/alexmorgan',
    linkedin: 'https://linkedin.com/in/alexmorgan',
    portfolio: 'https://alexmorgan.dev'
  },
  skills: [
    { skill_name: 'Python', category_code: 'AI', evidence: 'Built ML pipeline for 50k dataset', confidence: 'High', proficiency_level: 5, years_experience: 3, source: 'Resume' },
    { skill_name: 'React.js', category_code: 'SWE', evidence: 'Built full-stack web apps deployed on Vercel', confidence: 'High', proficiency_level: 4, years_experience: 2, source: 'Resume' },
    { skill_name: 'Data Structures & Algorithms', category_code: 'DSA', evidence: 'LeetCode 400+ problems solved', confidence: 'High', proficiency_level: 4, years_experience: 3, source: 'Manual' },
    { skill_name: 'PostgreSQL', category_code: 'SQL', evidence: 'Optimised slow queries reducing load by 60%', confidence: 'High', proficiency_level: 4, years_experience: 2, source: 'Resume' },
    { skill_name: 'Node.js', category_code: 'SWE', evidence: 'Built REST API serving 10k daily users', confidence: 'High', proficiency_level: 4, years_experience: 2, source: 'Resume' },
    { skill_name: 'System Design', category_code: 'SYSD', evidence: 'Designed distributed cache layer', confidence: 'Medium', proficiency_level: 3, years_experience: 1, source: 'Manual' },
    { skill_name: 'TensorFlow', category_code: 'AI', evidence: 'Trained ResNet classifier with 94% accuracy', confidence: 'High', proficiency_level: 4, years_experience: 2, source: 'Resume' },
    { skill_name: 'Object-Oriented Design', category_code: 'OOD', evidence: 'Designed modular microservice architecture', confidence: 'High', proficiency_level: 4, years_experience: 2, source: 'Manual' },
  ],
  soft_skills: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Critical Thinking'],
  languages_spoken: ['English (Fluent)', 'Spanish (Intermediate)', 'Hindi (Native)'],
  projects: [
    {
      title: 'Distributed Real-time Analytics Engine',
      description: 'Built a Kafka-backed event streaming platform processing 500k events/day with sub-100ms latency using Python, Redis, and React dashboard.',
      technologies_used: ['Python', 'Kafka', 'Redis', 'React', 'PostgreSQL']
    },
    {
      title: 'AI Resume Screener',
      description: 'NLP-powered resume screening tool using BERT embeddings to match candidates to job descriptions with 89% precision.',
      technologies_used: ['Python', 'BERT', 'FastAPI', 'Docker']
    },
    {
      title: 'Open Source CLI Task Manager',
      description: 'A productivity CLI tool with 800+ GitHub stars, written in Node.js with SQLite persistence.',
      technologies_used: ['Node.js', 'SQLite', 'TypeScript']
    }
  ],
  hackathons: [
    { hackathon_name: 'HackMIT 2025', result: 'Winner', description: 'Built a real-time sign-language interpreter using computer vision in 36 hours. Won $10,000 prize.' },
    { hackathon_name: 'Google Hash Code 2024', result: 'Finalist', description: 'Optimized supply chain routing algorithm, ranked top 5% globally.' },
    { hackathon_name: 'TreeHacks Stanford 2024', result: 'Participant', description: 'Built an AR-based mental health companion app.' }
  ],
  internships: [
    { role: 'Software Engineering Intern', organization: 'Stripe', description: 'Improved payment retry logic reducing failed transactions by 23%. Worked on Go microservices and Postgres query optimization.' },
    { role: 'AI/ML Research Intern', organization: 'Google Brain', description: 'Contributed to transformer model fine-tuning experiments for NLP benchmarks.' }
  ],
  certifications: [
    { certification_name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', year: '2025' },
    { certification_name: 'TensorFlow Developer Certificate', issuer: 'Google', year: '2024' }
  ],
  achievements: [
    "Dean's List — 4 consecutive semesters",
    'Codeforces Candidate Master (Rating: 1923)',
    'Published IEEE paper on federated learning',
    'Stanford CS Outstanding Undergraduate Research Award 2025'
  ],
  preferred_roles: ['AI/ML Engineer', 'Backend Architect', 'Full Stack Engineer', 'Data Scientist'],
  cv_file: 'alex_morgan_resume_2026.pdf',
  profile_completeness: 92
};
