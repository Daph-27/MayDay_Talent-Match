/**
 * @typedef {Object} CandidateSkill
 * @property {string} skill_name
 * @property {'DSA'|'COD'|'OOD'|'APTI'|'COMM'|'AI'|'CLOUD'|'SQL'|'SWE'|'SYSD'|'NETW'|'OS'|'OTHER'} category_code
 * @property {string} evidence
 * @property {'high'|'medium'|'low'} confidence
 * @property {number} proficiency_level - 1-10 scale
 * @property {number} years_experience
 * @property {'resume'|'manual'|'hackathon'} source
 */

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} description
 * @property {string[]} tech_used
 */

/**
 * @typedef {Object} Hackathon
 * @property {string} name
 * @property {'finalist'|'participant'|'winner'} result
 * @property {string} description
 */

/**
 * @typedef {Object} Internship
 * @property {string} role
 * @property {string} org
 * @property {string} description
 */

/**
 * @typedef {Object} Certification
 * @property {string} name
 * @property {string} issuer
 * @property {number} year
 */

/**
 * @typedef {Object} Links
 * @property {string} [github]
 * @property {string} [linkedin]
 * @property {string} [portfolio]
 */

/**
 * @typedef {Object} CandidateProfile
 * @property {string} [candidateId]
 * @property {string} name
 * @property {string} email
 * @property {string} [phone]
 * @property {string} [location]
 * @property {string} [education]
 * @property {number} [cgpa]
 * @property {number} [graduation_year]
 * @property {Links} links
 * @property {CandidateSkill[]} skills
 * @property {string[]} [soft_skills]
 * @property {string[]} [languages_spoken]
 * @property {Project[]} [projects]
 * @property {Hackathon[]} [hackathons]
 * @property {Internship[]} [internships]
 * @property {Certification[]} [certifications]
 * @property {string[]} [achievements]
 * @property {string[]} [preferred_roles]
 * @property {string} [cv_file]
 * @property {number} [profile_completeness] - 0-1 scale
 */

export {};
