import { cn } from '@/utils/cn';

export default function ProgressBar({ value = 0, label, showValue = true, className, trackClassName }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && <span className="font-medium text-[var(--color-ink-700)]">{label}</span>}
          {showValue && <span className="font-mono text-xs text-[var(--color-ink-500)]">{clamped}%</span>}
        </div>
      )}
      <div className={cn('h-2 w-full overflow-hidden rounded-full bg-[var(--color-ink-100)]', trackClassName)}>
        <div
          className="h-full rounded-full gradient-brand"
          style={{ width: `${clamped}%`, transition: 'width 700ms var(--ease-out-quart)' }}
        />
      </div>
    </div>
  );
}
