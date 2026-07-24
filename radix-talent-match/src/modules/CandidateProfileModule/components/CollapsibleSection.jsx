import { ChevronDown, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

export default function CollapsibleSection({
  id,
  number,
  title,
  subtitle,
  isOpen = false,
  onToggle,
  isCompleted = false,
  errorCount = 0,
  isSaving = false,
  children
}) {
  return (
    <Card className="overflow-hidden transition-all duration-300">
      {/* Section Header */}
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'flex w-full items-center justify-between p-5 text-left transition-colors',
          isOpen ? 'bg-[var(--color-ink-50)]/40' : 'hover:bg-[var(--color-ink-50)]/60'
        )}
        aria-expanded={isOpen}
        aria-controls={`section-content-${id}`}
      >
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors',
              isCompleted
                ? 'bg-emerald-100 text-emerald-700'
                : errorCount > 0
                ? 'bg-red-100 text-red-700'
                : 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
            )}
          >
            {isCompleted ? <CheckCircle2 size={18} /> : number}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-base font-semibold text-[var(--color-ink-900)]">
                {title}
              </h3>
              {isCompleted && (
                <Badge tone="success" className="text-[10px] py-0.5 px-2">
                  Completed
                </Badge>
              )}
              {errorCount > 0 && (
                <Badge tone="error" icon={AlertCircle} className="text-[10px] py-0.5 px-2">
                  {errorCount} {errorCount === 1 ? 'error' : 'errors'}
                </Badge>
              )}
            </div>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[var(--color-ink-500)] max-w-xl">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isSaving && (
            <span className="hidden items-center gap-1.5 text-xs text-[var(--color-primary-600)] sm:flex">
              <RefreshCw size={13} className="animate-spin" /> Saving…
            </span>
          )}

          <div
            className={cn(
              'rounded-full p-1.5 text-[var(--color-ink-500)] transition-transform duration-200',
              isOpen && 'rotate-180 bg-[var(--color-ink-100)]'
            )}
          >
            <ChevronDown size={18} />
          </div>
        </div>
      </button>

      {/* Section Content */}
      {isOpen && (
        <div
          id={`section-content-${id}`}
          className="border-t border-[var(--color-border)] p-6 animate-in space-y-4"
        >
          {children}
        </div>
      )}
    </Card>
  );
}
