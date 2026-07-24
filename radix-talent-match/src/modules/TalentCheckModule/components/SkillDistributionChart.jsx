import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { BarChart3 } from 'lucide-react';

export default function SkillDistributionChart({ distribution = {} }) {
  const categoriesList = Object.entries(distribution).map(([key, count]) => ({
    category: key,
    count: count || 0
  }));

  const maxCount = Math.max(1, ...categoriesList.map(c => c.count));

  return (
    <Card className="p-5 bg-white border-[var(--color-border)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-3 mb-4">
        <BarChart3 className="text-[var(--color-primary-500)]" size={18} />
        <h4 className="font-display text-sm font-semibold text-[var(--color-ink-900)]">
          Employability Category Skill Distribution
        </h4>
      </div>

      <div className="space-y-3.5">
        {categoriesList.map((item, idx) => {
          const percentage = (item.count / maxCount) * 100;
          return (
            <div key={idx} className="flex items-center gap-4 text-xs">
              {/* Label */}
              <span className="w-14 font-mono font-bold text-[var(--color-ink-700)] text-right">
                {item.category}
              </span>

              {/* Bar Container */}
              <div className="flex-1 h-6 bg-[var(--color-ink-50)] rounded-md overflow-hidden relative border border-[var(--color-border)]/40">
                <div
                  className="h-full rounded-md bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-accent-500)] transition-all duration-700"
                  style={{ width: `${Math.max(4, percentage)}%` }}
                />
                {/* Count badge positioned on the bar */}
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-mono font-bold text-[10px] text-[var(--color-ink-900)] bg-white/80 px-1.5 py-0.5 rounded-full border border-black/5 shadow-sm">
                  {item.count} {item.count === 1 ? 'skill' : 'skills'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-[10px] text-[var(--color-ink-500)] font-medium">
        <span>DSA: Algorithms</span>
        <span>AI: Machine Learning</span>
        <span>SQL: Database</span>
        <span>SYS: Design</span>
      </div>
    </Card>
  );
}
