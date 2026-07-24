import { PlugZap } from 'lucide-react';
import Card from './Card';
import { cn } from '@/utils/cn';

/**
 * Frames a module's placeholder (or, later, its real implementation)
 * inside consistent page chrome. The Module component itself is passed
 * in as `children` — this wrapper never contains module logic.
 */
export default function IntegrationContainer({ moduleName, owner, children, className }) {
  return (
    <Card className={cn('relative overflow-hidden p-1.5', className)}>
      <div className="flex items-center gap-2 rounded-t-[var(--radius-md)] border-b border-dashed border-[var(--color-primary-100)] bg-[var(--color-primary-50)]/60 px-4 py-2.5 text-xs font-medium text-[var(--color-primary-700)]">
        <PlugZap size={13} strokeWidth={2.25} />
        <span>
          Integration point &middot; <span className="font-semibold">{moduleName}</span>
          {owner && <span className="text-[var(--color-primary-600)]/70"> &middot; {owner}</span>}
        </span>
      </div>
      <div className="min-h-[420px] p-6 sm:p-8">
        {/* TEAM INTEGRATION START — replace only the module below, never this wrapper */}
        {children}
        {/* TEAM INTEGRATION END */}
      </div>
    </Card>
  );
}
