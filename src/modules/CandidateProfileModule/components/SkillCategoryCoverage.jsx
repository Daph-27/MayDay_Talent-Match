import Badge from '@/components/ui/Badge';
import { RADIX_SKILLSETS } from '@/constants/navigation';

/**
 * SkillCategoryCoverage - Shows which RADIX skill categories have at least one skill added
 * This is a SELF-CHECK view only — NOT a readiness score or company comparison.
 * Talent Check module handles the official per-skillset gap analysis.
 * 
 * Visual distinction:
 * - Highlighted badge: category has ≥1 skill
 * - Greyed out: category is empty
 */
export default function SkillCategoryCoverage({ skills = [] }) {
  // Build a map of which categories have skills
  const categoriesWithSkills = new Set();
  
  if (skills && Array.isArray(skills)) {
    skills.forEach(skill => {
      if (skill.skill_name?.trim()) {
        // Map old category codes to RADIX_SKILLSETS labels if needed
        const category = mapCategoryCodeToLabel(skill.category_code);
        if (category) {
          categoriesWithSkills.add(category);
        }
      }
    });
  }

  // Count filled categories
  const filledCount = categoriesWithSkills.size;
  const totalCount = RADIX_SKILLSETS.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Your Skill Coverage (self-check)</h3>
        <span className="text-xs font-semibold text-gray-600">
          {filledCount} / {totalCount} categories
        </span>
      </div>

      <p className="text-xs text-gray-500">
        Quick overview of which skill categories you've added. This is for your reference only — 
        Talent Check provides detailed company-specific analysis.
      </p>

      <div className="flex flex-wrap gap-2">
        {RADIX_SKILLSETS.map(category => {
          const hasCategorySkills = categoriesWithSkills.has(category);
          
          return (
            <Badge
              key={category}
              variant={hasCategorySkills ? 'default' : 'secondary'}
              className={hasCategorySkills ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-400'}
            >
              {category}
              {hasCategorySkills && ' ✓'}
            </Badge>
          );
        })}
      </div>

      {filledCount === 0 && (
        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-gray-700">
          ℹ️ Start adding skills to see coverage across different categories.
        </div>
      )}

      {filledCount > 0 && filledCount < 6 && (
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded text-xs text-gray-700">
          💡 Tip: Diversifying across more skill categories can improve your profile.
        </div>
      )}
    </div>
  );
}

/**
 * Map old category codes (DSA, COD, etc.) to RADIX_SKILLSETS labels
 * Allows profile schema to use short codes while displaying friendly names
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
    'OTHER': null, // Don't count "OTHER" towards coverage
  };
  
  return codeToLabelMap[code] || null;
}
