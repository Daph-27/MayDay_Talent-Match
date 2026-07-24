import SkillsetGapRow from './SkillsetGapRow';

export default function GapBreakdown({ skillsetResults, company }) {
  const sorted = [...skillsetResults].sort((a, b) => b.gap - a.gap); // biggest gaps first

  return (
    <div className="space-y-1">
      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 pb-3 text-[11px] text-[var(--color-ink-400)]">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> Met (≥ bar)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-amber-400" /> Close (within 15)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-red-400" /> Gap (&gt;15 below bar)
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="inline-block h-2 w-0.5 rounded-full opacity-60" style={{ backgroundColor: company.color }} />
          <span style={{ color: company.color }}>Company bar</span>
        </div>
      </div>

      <div className="divide-y divide-transparent">
        {sorted.map((row, i) => (
          <SkillsetGapRow
            key={row.code}
            row={row}
            companyColor={company.color}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
