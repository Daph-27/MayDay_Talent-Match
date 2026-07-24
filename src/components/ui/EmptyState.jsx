import { Inbox } from 'lucide-react';
import Button from './Button';
import { cn } from '@/utils/cn';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description,
  actionLabel,
  onAction,
  className,
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-14 text-center', className)}>
      <div className="rounded-full bg-[var(--color-ink-50)] p-4 text-[var(--color-ink-300)]">
        <Icon size={26} strokeWidth={1.75} />
      </div>
      <div>
        <p className="font-display text-base font-semibold text-[var(--color-ink-900)]">{title}</p>
        {description && <p className="mt-1 max-w-sm text-sm text-[var(--color-ink-500)]">{description}</p>}
      </div>
      {actionLabel && (
        <Button size="sm" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
