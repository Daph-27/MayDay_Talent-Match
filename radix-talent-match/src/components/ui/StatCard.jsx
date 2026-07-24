import Card from './Card';
import { cn } from '@/utils/cn';

export default function StatCard({ label, value, delta, deltaTone = 'success', icon: Icon, className }) {
  return (
    <Card className={cn('p-5 animate-in', className)} interactive>
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-[var(--color-ink-500)]">{label}</p>
        {Icon && (
          <div className="rounded-[var(--radius-sm)] bg-[var(--color-primary-50)] p-2 text-[var(--color-primary-600)]">
            <Icon size={16} strokeWidth={2.25} />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-end justify-between">
        <p className="font-display text-2xl font-semibold text-[var(--color-ink-900)]">{value}</p>
        {delta && (
          <span
            className={cn(
              'text-xs font-medium rounded-full px-2 py-0.5',
              deltaTone === 'success' && 'bg-[var(--color-success-100)] text-[var(--color-success-500)]',
              deltaTone === 'warning' && 'bg-[var(--color-warning-100)] text-[var(--color-warning-500)]'
            )}
          >
            {delta}
          </span>
        )}
      </div>
    </Card>
  );
}
