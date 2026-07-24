import { Sparkles } from 'lucide-react';

/**
 * Rendered by every module's placeholder.jsx until that team replaces it
 * with their real component. Purely presentational — no module logic.
 */
export default function ModulePlaceholder({ moduleName, owner, mission }) {
  return (
    <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-4 rounded-[var(--radius-md)] border border-dashed border-[var(--color-ink-200)] bg-[var(--color-ink-50)]/60 px-6 py-12 text-center">
      <div className="gradient-brand flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)]">
        <Sparkles size={20} strokeWidth={2} />
      </div>
      <div>
        <p className="font-display text-lg font-semibold text-[var(--color-ink-900)]">Module ready for integration</p>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-[var(--color-ink-500)]">
          This area is reserved for <span className="font-medium text-[var(--color-ink-700)]">{moduleName}</span>
          {owner && <> &middot; developed by <span className="font-medium text-[var(--color-ink-700)]">{owner}</span></>}.
        </p>
        {mission && <p className="mx-auto mt-3 max-w-md text-xs text-[var(--color-ink-500)]">{mission}</p>}
      </div>
      <p className="rounded-full bg-white px-3 py-1 text-xs font-mono text-[var(--color-ink-500)] shadow-[var(--shadow-xs)]">
        Replace this placeholder with the real implementation
      </p>
    </div>
  );
}
