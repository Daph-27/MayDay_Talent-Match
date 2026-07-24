import { Controller } from 'react-hook-form';
import ChipInput from '@/components/ui/ChipInput';

export default function PreferredRolesSection({ control }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
        Preferred Job Roles (Type and press Enter or comma)
      </label>
      <Controller
        name="preferred_roles"
        control={control}
        render={({ field }) => (
          <ChipInput
            value={field.value || []}
            onChange={field.onChange}
            placeholder="e.g. Full Stack Engineer, Backend Architect, AI Engineer, DevOps Engineer..."
          />
        )}
      />
      <p className="mt-1.5 text-xs text-[var(--color-ink-500)]">
        Specify target roles to customize job matching algorithms.
      </p>
    </div>
  );
}
