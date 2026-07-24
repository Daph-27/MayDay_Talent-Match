import { useFieldArray } from 'react-hook-form';
import { Plus, Trash2, Award } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function CertificationsSection({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'certifications',
  });

  const handleAddCertification = () => {
    append({
      certification_name: '',
      issuer: '',
      year: '',
    });
  };

  return (
    <div className="space-y-4">
      {fields.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] p-8 text-center bg-[var(--color-ink-50)]/40">
          <Award size={32} className="text-[var(--color-ink-300)] mb-2" />
          <p className="text-sm font-medium text-[var(--color-ink-700)]">No certifications added yet</p>
          <p className="mt-1 text-xs text-[var(--color-ink-500)] max-w-sm">
            Add AWS, GCP, CKA, Meta, or Coursera professional credentials.
          </p>
          <Button type="button" size="sm" variant="secondary" icon={Plus} onClick={handleAddCertification} className="mt-4">
            Add Certification
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {fields.map((field, index) => (
            <Card key={field.id} className="p-4 relative bg-white border-[var(--color-border)]">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[var(--color-border)]">
                <span className="text-xs font-semibold text-[var(--color-primary-600)] uppercase tracking-wider">
                  Certification #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-full p-1 text-[var(--color-error-500)] hover:bg-[var(--color-error-100)] transition-colors"
                  title="Remove Certification"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Certification Name */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Certification Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AWS Certified Solutions Architect"
                    {...register(`certifications.${index}.certification_name`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.certifications?.[index]?.certification_name && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.certifications[index].certification_name.message}</p>
                  )}
                </div>

                {/* Issuer */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Issuer <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Amazon Web Services, Linux Foundation"
                    {...register(`certifications.${index}.issuer`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                  {errors.certifications?.[index]?.issuer && (
                    <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.certifications[index].issuer.message}</p>
                  )}
                </div>

                {/* Year */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Year Issued
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2025"
                    {...register(`certifications.${index}.year`)}
                    className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Button type="button" variant="secondary" size="sm" icon={Plus} onClick={handleAddCertification} className="w-full sm:w-auto">
        Add Certification
      </Button>
    </div>
  );
}
