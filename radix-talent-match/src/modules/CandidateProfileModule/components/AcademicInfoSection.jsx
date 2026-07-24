import { GraduationCap, Award, Calendar } from 'lucide-react';

export default function AcademicInfoSection({ register, errors }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {/* Education / College */}
      <div className="sm:col-span-3">
        <label htmlFor="education" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          College / Degree & Department
        </label>
        <div className="relative">
          <GraduationCap size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="education"
            type="text"
            placeholder="B.Tech Computer Science, Stanford University"
            {...register('education')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>

      {/* CGPA */}
      <div>
        <label htmlFor="cgpa" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          CGPA / GPA
        </label>
        <div className="relative">
          <Award size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="cgpa"
            type="text"
            placeholder="3.9 / 4.0 or 9.2 / 10"
            {...register('cgpa')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>

      {/* Graduation Year */}
      <div className="sm:col-span-2">
        <label htmlFor="graduation_year" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          Graduation Year
        </label>
        <div className="relative">
          <Calendar size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="graduation_year"
            type="text"
            placeholder="2026"
            {...register('graduation_year')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>
    </div>
  );
}
