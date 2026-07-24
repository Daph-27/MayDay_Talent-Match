import { useFieldArray, Controller } from 'react-hook-form';
import { Plus, Trash2, FolderGit2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ChipInput from '@/components/ui/ChipInput';

export default function ProjectsSection({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'projects',
  });

  const handleAddProject = () => {
    append({
      title: '',
      description: '',
      technologies_used: [],
    });
  };

  return (
    <div className="space-y-4">
      {fields.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-8 text-center bg-[var(--color-ink-50)]/40">
          <FolderGit2 size={32} className="text-[var(--color-ink-300)] mb-2" />
          <p className="text-sm font-medium text-[var(--color-ink-700)]">No projects added yet</p>
          <p className="mt-1 text-xs text-[var(--color-ink-500)] max-w-sm">
            Showcase your best engineering and technical projects.
          </p>
          <Button type="button" size="sm" variant="secondary" icon={Plus} onClick={handleAddProject} className="mt-4">
            Add First Project
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {fields.map((field, index) => (
            <Card key={field.id} className="p-4 relative bg-white border-[var(--color-border)]">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-primary-600)] uppercase tracking-wider">
                  Project #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-full p-1 text-[var(--color-error-500)] hover:bg-[var(--color-error-100)] transition-colors"
                  title="Remove Project"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="space-y-3">
                {/* Title */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Project Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Distributed Real-time Analytics Engine"
                    {...register(`projects.${index}.title`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.projects?.[index]?.title && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.projects[index].title.message}</p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Description & Key Highlights
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe architecture, user scale, and impact..."
                    {...register(`projects.${index}.description`)}
                    className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>

                {/* Technologies Used */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Technologies Used
                  </label>
                  <Controller
                    name={`projects.${index}.technologies_used`}
                    control={control}
                    render={({ field: chipField }) => (
                      <ChipInput
                        value={chipField.value || []}
                        onChange={chipField.onChange}
                        placeholder="e.g. React, Node.js, Docker, Redis..."
                      />
                    )}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Button type="button" variant="secondary" size="sm" icon={Plus} onClick={handleAddProject} className="w-full sm:w-auto">
        Add Project
      </Button>
    </div>
  );
}
