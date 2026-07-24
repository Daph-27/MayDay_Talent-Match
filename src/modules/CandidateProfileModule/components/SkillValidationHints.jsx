import { useSkillValidationHints } from '../hooks/useSkillValidationHints';

/**
 * SkillValidationHints - Display contextual hints for missing skill categories
 * 
 * Shows 2-3 highest-priority missing categories with friendly nudges
 * Helps guide users toward a more well-rounded profile without being prescriptive
 */
export default function SkillValidationHints({ skills = [] }) {
  const hints = useSkillValidationHints(skills);

  // Show only top 2-3 hints to avoid overwhelming the user
  const visibleHints = hints.slice(0, 3);

  if (visibleHints.length === 0) {
    return null; // No hints needed — good coverage
  }

  return (
    <div className="mt-4 space-y-2">
      <p className="text-xs font-medium text-gray-700">💡 Suggestions to strengthen your profile:</p>
      <div className="space-y-2">
        {visibleHints.map((hint, idx) => (
          <div
            key={idx}
            className="flex gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-gray-700"
          >
            <span className="text-blue-600 font-semibold flex-shrink-0">→</span>
            <p>{hint.hint}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
