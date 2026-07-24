import { useFieldArray } from 'react-hook-form';
import { Plus, Trash2, Code2, ShieldAlert } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { SKILL_CATEGORIES, CONFIDENCE_LEVELS, SKILL_SOURCES } from '../constants';

export default function TechnicalSkillsSection({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'skills',
  });

  const handleAddSkill = () => {
    append({
      skill_name: '',
      category_code: 'SWE',
      evidence: '',
      confidence: 'High',
      proficiency_level: 4,
      years_experience: 1,
      source: 'Manual',
    });
  };

  return (
    <div className="space-y-4">
      {fields.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-8 text-center bg-[var(--color-ink-50)]/40">
          <Code2 size={32} className="text-[var(--color-ink-300)] mb-2" />
          <p className="text-sm font-medium text-[var(--color-ink-700)]">No technical skills added yet</p>
          <p className="mt-1 text-xs text-[var(--color-ink-500)] max-w-sm">
            Add skills categorized by RADIX framework codes (DSA, AI, SQL, System Design, etc.)
          </p>
          <Button type="button" size="sm" variant="secondary" icon={Plus} onClick={handleAddSkill} className="mt-4">
            Add First Skill
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {fields.map((field, index) => (
            <Card key={field.id} className="p-4 relative bg-white border-[var(--color-border)]">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-primary-600)] uppercase tracking-wider">
                  Skill #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-full p-1 text-[var(--color-error-500)] hover:bg-[var(--color-error-100)] transition-colors"
                  title="Remove Skill"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {/* Skill Name */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Skill Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. React.js, Python, PostgreSQL"
                    {...register(`skills.${index}.skill_name`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.skills?.[index]?.skill_name && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.skills[index].skill_name.message}</p>
                  )}
                </div>

                {/* Category Code */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Category Code <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register(`skills.${index}.category_code`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  >
                    {SKILL_CATEGORIES.map((cat) => (
                      <option key={cat.code} value={cat.code}>
                        {cat.code} — {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Confidence */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Confidence
                  </label>
                  <select
                    {...register(`skills.${index}.confidence`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  >
                    {CONFIDENCE_LEVELS.map((conf) => (
                      <option key={conf} value={conf}>
                        {conf} Confidence
                      </option>
                    ))}
                  </select>
                </div>

                {/* Evidence */}
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Evidence / Project Proof
                  </label>
                  <input
                    type="text"
                    placeholder="Built full-stack analytics engine with 10k users"
                    {...register(`skills.${index}.evidence`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>

                {/* Source */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Source
                  </label>
                  <select
                    {...register(`skills.${index}.source`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  >
                    {SKILL_SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Proficiency Level (1-5) */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Proficiency Level (1 to 5)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    {...register(`skills.${index}.proficiency_level`, { valueAsNumber: true })}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>

                {/* Years Experience */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    {...register(`skills.${index}.years_experience`, { valueAsNumber: true })}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Button type="button" variant="secondary" size="sm" icon={Plus} onClick={handleAddSkill} className="w-full sm:w-auto">
        Add Skill
      </Button>
    </div>
  );
}
