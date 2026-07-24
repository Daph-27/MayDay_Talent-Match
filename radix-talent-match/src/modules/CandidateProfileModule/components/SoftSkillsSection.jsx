import { Controller } from 'react-hook-form';
import ChipInput from '@/components/ui/ChipInput';

export default function SoftSkillsSection({ control }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
        Soft Skills (Type and press Enter or comma)
      </label>
      <Controller
        name="soft_skills"
        control={control}
        render={({ field }) => (
          <ChipInput
            value={field.value || []}
            onChange={field.onChange}
            placeholder="e.g. Leadership, Problem Solving, Public Speaking, Teamwork..."
          />
        )}
      />
      <p className="mt-1.5 text-xs text-[var(--color-ink-500)]">
        Add key soft skills and interpersonal competencies.
      </p>
    </div>
  );
}
