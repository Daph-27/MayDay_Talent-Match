import { useFieldArray } from 'react-hook-form';
import { Plus, Trash2, Briefcase } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function InternshipsSection({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'internships',
  });

  const handleAddInternship = () => {
    append({
      role: '',
      organization: '',
      description: '',
    });
  };

  return (
    <div className="space-y-4">
      {fields.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-8 text-center bg-[var(--color-ink-50)]/40">
          <Briefcase size={32} className="text-[var(--color-ink-300)] mb-2" />
          <p className="text-sm font-medium text-[var(--color-ink-700)]">No internships added yet</p>
          <p className="mt-1 text-xs text-[var(--color-ink-500)] max-w-sm">
            Add work experience, internships, or co-op roles.
          </p>
          <Button type="button" size="sm" variant="secondary" icon={Plus} onClick={handleAddInternship} className="mt-4">
            Add Internship
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {fields.map((field, index) => (
            <Card key={field.id} className="p-4 relative bg-white border-[var(--color-border)]">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-primary-600)] uppercase tracking-wider">
                  Internship #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-full p-1 text-[var(--color-error-500)] hover:bg-[var(--color-error-100)] transition-colors"
                  title="Remove Internship"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Role */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Role / Position <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Intern"
                    {...register(`internships.${index}.role`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.internships?.[index]?.role && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.internships[index].role.message}</p>
                  )}
                </div>

                {/* Organization */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Company / Organization <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Google, Stripe, Microsoft"
                    {...register(`internships.${index}.organization`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.internships?.[index]?.organization && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.internships[index].organization.message}</p>
                  )}
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Responsibilities & Outcomes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Optimized backend microservices, increasing throughput by 40%..."
                    {...register(`internships.${index}.description`)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-2.5 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Button type="button" variant="secondary" size="sm" icon={Plus} onClick={handleAddInternship} className="w-full sm:w-auto">
        Add Internship
      </Button>
    </div>
  );
}
