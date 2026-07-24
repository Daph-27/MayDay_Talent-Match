import { cn } from '@/utils/cn';

export default function SectionHeader({ eyebrow, title, description, action, className }) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-primary-600)]">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-2xl font-semibold text-[var(--color-ink-900)] sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-[15px] text-[var(--color-ink-500)]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
