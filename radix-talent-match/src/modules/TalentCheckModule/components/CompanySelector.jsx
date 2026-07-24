import { cn } from '@/utils/cn';

export default function CompanySelector({ companies, selected, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {companies.map((company) => {
        const isSelected = selected.id === company.id;
        return (
          <button
            key={company.id}
            type="button"
            onClick={() => onChange(company)}
            className={cn(
              'relative flex flex-col items-start gap-1 rounded-[var(--radius-lg)] border p-4 text-left transition-all duration-200',
              isSelected
                ? 'border-[var(--color-primary-500)] bg-[var(--color-primary-50)] shadow-[var(--shadow-glow)]'
                : 'border-[var(--color-border)] bg-white hover:border-[var(--color-ink-200)] hover:shadow-[var(--shadow-sm)]'
            )}
          >
            {/* Logo Badge */}
            <div
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] text-lg font-bold text-white shadow-sm"
              style={{ backgroundColor: company.color }}
            >
              {company.logo}
            </div>

            <div className="mt-1">
              <p className="font-display text-sm font-bold text-[var(--color-ink-900)]">
                {company.name}
              </p>
              <p className="text-[11px] text-[var(--color-ink-500)] leading-snug mt-0.5">
                {company.tagline}
              </p>
              <p className="mt-1 text-[10px] font-semibold text-[var(--color-ink-300)] uppercase tracking-wider">
                {company.domain}
              </p>
            </div>

            {/* Selected ring */}
            {isSelected && (
              <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary-500)]">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
