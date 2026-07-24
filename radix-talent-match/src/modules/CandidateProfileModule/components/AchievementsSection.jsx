import { Controller } from 'react-hook-form';
import ChipInput from '@/components/ui/ChipInput';

export default function AchievementsSection({ control }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
        Key Honors & Achievements (Type and press Enter or comma)
      </label>
      <Controller
        name="achievements"
        control={control}
        render={({ field }) => (
          <ChipInput
            value={field.value || []}
            onChange={field.onChange}
            placeholder="e.g. Dean's Honor Roll, Codeforces Candidate Master, Published IEEE Paper..."
          />
        )}
      />
      <p className="mt-1.5 text-xs text-[var(--color-ink-500)]">
        Add competitive programming ranks, academic honors, or publication titles.
      </p>
    </div>
  );
}
