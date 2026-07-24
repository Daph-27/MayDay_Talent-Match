import { cn } from '@/utils/cn';

const TONES = {
  neutral: 'bg-[var(--color-ink-50)] text-[var(--color-ink-700)]',
  primary: 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]',
  success: 'bg-[var(--color-success-100)] text-[var(--color-success-500)]',
  warning: 'bg-[var(--color-warning-100)] text-[var(--color-warning-500)]',
  error: 'bg-[var(--color-error-100)] text-[var(--color-error-500)]',
};

export default function Badge({ tone = 'neutral', icon: Icon, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium',
        TONES[tone],
        className
      )}
    >
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  );
}
