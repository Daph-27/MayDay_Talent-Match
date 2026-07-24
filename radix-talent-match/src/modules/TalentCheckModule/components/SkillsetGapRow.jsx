/**
 * SkillsetGapRow — one row per RADIX skillset.
 * Shows candidate score, company bar, and the visual gap/surplus.
 */
export default function SkillsetGapRow({ row, companyColor, index }) {
  const { label, candidate, expected, gap, status } = row;

  const statusConfig = {
    met:   { bg: 'bg-emerald-500', text: 'text-emerald-600', badge: 'Met',  badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    close: { bg: 'bg-amber-400',   text: 'text-amber-600',   badge: 'Close', badgeClass: 'bg-amber-50 text-amber-700 border-amber-200' },
    gap:   { bg: 'bg-red-400',     text: 'text-red-600',     badge: 'Gap',   badgeClass: 'bg-red-50 text-red-700 border-red-200' },
  }[status];

  return (
    <div
      className="group grid grid-cols-[1fr_auto] gap-x-4 items-center py-3 px-1 border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-ink-50)] rounded-lg transition-colors"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Left: label + bars */}
      <div className="space-y-1.5 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--color-ink-800)] truncate">{label}</p>
          <div className="flex items-center gap-2 text-xs shrink-0">
            <span className="text-[var(--color-ink-400)]">You <strong className="text-[var(--color-ink-700)]">{candidate}</strong></span>
            <span className="text-[var(--color-ink-300)]">|</span>
            <span className="text-[var(--color-ink-400)]">Bar <strong className="text-[var(--color-ink-700)]">{expected}</strong></span>
          </div>
        </div>

        {/* Dual-bar: company bar (bg) + candidate score (fg) */}
        <div className="relative h-2 w-full rounded-full bg-[var(--color-ink-100)] overflow-hidden">
          {/* Company bar marker */}
          <div
            className="absolute top-0 h-full w-0.5 rounded-full z-10 opacity-60"
            style={{ left: `${expected}%`, backgroundColor: companyColor }}
          />
          {/* Candidate fill */}
          <div
            className={`absolute top-0 left-0 h-full rounded-full transition-all duration-700 ease-out ${statusConfig.bg}`}
            style={{ width: `${candidate}%` }}
          />
        </div>
      </div>

      {/* Right: status badge + gap number */}
      <div className="flex flex-col items-end gap-0.5 shrink-0">
        <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusConfig.badgeClass}`}>
          {statusConfig.badge}
        </span>
        <span className={`text-xs font-bold ${statusConfig.text}`}>
          {gap > 0 ? `−${gap}` : `+${Math.abs(gap)}`}
        </span>
      </div>
    </div>
  );
}
