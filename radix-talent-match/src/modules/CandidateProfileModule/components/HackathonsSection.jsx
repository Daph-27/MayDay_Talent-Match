import { useFieldArray } from 'react-hook-form';
import { Plus, Trash2, Trophy } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { HACKATHON_RESULTS } from '../constants';

export default function HackathonsSection({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'hackathons',
  });

  const handleAddHackathon = () => {
    append({
      hackathon_name: '',
      result: 'Participant',
      description: '',
    });
  };

  return (
    <div className="space-y-4">
      {fields.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-8 text-center bg-[var(--color-ink-50)]/40">
          <Trophy size={32} className="text-[var(--color-ink-300)] mb-2" />
          <p className="text-sm font-medium text-[var(--color-ink-700)]">No hackathons added yet</p>
          <p className="mt-1 text-xs text-[var(--color-ink-500)] max-w-sm">
            Add hackathon achievements, winner/finalist badges, and prototype details.
          </p>
          <Button type="button" size="sm" variant="secondary" icon={Plus} onClick={handleAddHackathon} className="mt-4">
            Add Hackathon
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((field, index) => (
            <Card key={field.id} className="p-4 relative bg-white border-[var(--color-border)]">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-primary-600)] uppercase tracking-wider">
                  Hackathon #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-full p-1 text-[var(--color-error-500)] hover:bg-[var(--color-error-100)] transition-colors"
                  title="Remove Hackathon"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="space-y-3">
                {/* Hackathon Name */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Hackathon Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. HackMIT 2025"
                    {...register(`hackathons.${index}.hackathon_name`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.hackathons?.[index]?.hackathon_name && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.hackathons[index].hackathon_name.message}</p>
                  )}
                </div>

                {/* Result */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Result / Standing
                  </label>
                  <select
                    {...register(`hackathons.${index}.result`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  >
                    {HACKATHON_RESULTS.map((res) => (
                      <option key={res} value={res}>
                        🏆 {res}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Description & Project Built
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Built AI-driven code analyzer in 36 hours..."
                    {...register(`hackathons.${index}.description`)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-2.5 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Button type="button" variant="secondary" size="sm" icon={Plus} onClick={handleAddHackathon} className="w-full sm:w-auto">
        Add Hackathon
      </Button>
    </div>
  );
}
