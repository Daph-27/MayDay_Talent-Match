/**
 * @typedef {Object} ExtractedSkill
 * @property {string} name
 * @property {'coding'|'dsa'|'ood'|'aptitude'|'communication'|'ai'|'cloud'|'sql'|'swe'|'system-design'|'networking'|'os'|'other'} category
 * @property {number} weight - relative importance, 0-1
 *
 * @typedef {Object} JDAnalysisResult
 * @property {string} jdId
 * @property {string} title
 * @property {string} company
 * @property {ExtractedSkill[]} skills
 * @property {string[]} technologies
 */
export {};
