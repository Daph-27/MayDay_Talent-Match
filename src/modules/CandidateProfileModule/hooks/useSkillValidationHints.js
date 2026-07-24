import { useMemo } from 'react';

/**
 * useSkillValidationHints - Generate helpful nudges for missing skill categories
 * 
 * Rules are generic and NOT company-specific:
 * - Coding: Most tech roles expect this
 * - DSA: Data structures & algorithms — common in technical interviews
 * - SQL: Database knowledge — widely valued
 * - System Design: Senior/mid-level roles often expect this
 * - Cloud: Increasingly important for modern backend/devops roles
 * 
 * Returns array of hint objects with { category, hint, priority }
 * Hints are sorted by priority (most important first)
 */
export function useSkillValidationHints(skills = []) {
  const hints = useMemo(() => {
    // Build set of categories that have at least one skill
    const filledCategories = new Set();
    
    if (skills && Array.isArray(skills)) {
      skills.forEach(skill => {
        if (skill.skill_name?.trim()) {
          const category = mapCategoryCodeToLabel(skill.category_code);
          if (category) {
            filledCategories.add(category);
          }
        }
      });
    }

    // Define hints for empty categories (ordered by priority)
    const hintRules = [
      {
        category: 'Coding',
        hint: 'No coding skills added. Most technical roles expect proficiency in at least one programming language.',
        priority: 1,
      },
      {
        category: 'DSA',
        hint: 'No DSA (Data Structures & Algorithms) skills. Important for technical interviews and backend roles.',
        priority: 2,
      },
      {
        category: 'SQL',
        hint: 'No SQL skills. Database knowledge is valuable across many roles.',
        priority: 3,
      },
      {
        category: 'System Design',
        hint: 'No System Design skills. Often expected for mid-to-senior level positions.',
        priority: 4,
      },
      {
        category: 'Cloud',
        hint: 'No Cloud platform experience (AWS, Azure, GCP, etc.). Increasingly important in modern development.',
        priority: 5,
      },
      {
        category: 'Communication',
        hint: 'No soft skills in Communication. This is valuable across all roles.',
        priority: 6,
      },
    ];

    // Filter to only categories without skills, sorted by priority
    return hintRules
      .filter(rule => !filledCategories.has(rule.category))
      .sort((a, b) => a.priority - b.priority);
  }, [skills]);

  return hints;
}

/**
 * Map category codes (DSA, COD, etc.) to RADIX_SKILLSETS labels
 */
function mapCategoryCodeToLabel(code) {
  if (!code) return null;
  
  const codeToLabelMap = {
    'COD': 'Coding',
    'DSA': 'DSA',
    'OOD': 'OOD',
    'APTI': 'Aptitude',
    'COMM': 'Communication',
    'AI': 'AI',
    'CLOUD': 'Cloud',
    'SQL': 'SQL',
    'SWE': 'SWE',
    'SYSD': 'System Design',
    'NETW': 'Networking',
    'OS': 'OS',
    'OTHER': null,
  };
  
  return codeToLabelMap[code] || null;
}
