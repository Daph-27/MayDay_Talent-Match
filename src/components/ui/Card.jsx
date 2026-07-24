import { cn } from '@/utils/cn';

/**
 * Base surface used throughout the app. Pass `interactive` for hover lift.
 */
export default function Card({ className, interactive = false, glass = false, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--color-border)]',
        glass ? 'glass' : 'bg-[var(--color-surface)]',
        'shadow-[var(--shadow-sm)]',
        interactive && 'card-elevate cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
