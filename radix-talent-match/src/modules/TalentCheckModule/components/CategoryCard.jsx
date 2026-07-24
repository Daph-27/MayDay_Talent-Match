import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Sparkles, HelpCircle, Lightbulb } from 'lucide-react';

export default function CategoryCard({ name, score, strength, weakness, recommendation }) {
  return (
    <Card className="p-5 bg-white border-[var(--color-border)] hover:border-[var(--color-primary-200)] transition-colors">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3 mb-4">
        <h4 className="font-display text-base font-bold text-[var(--color-ink-900)]">
          {name}
        </h4>
        <Badge tone={score >= 70 ? 'success' : score >= 40 ? 'warning' : 'error'}>
          {score} / 100
        </Badge>
      </div>

      <div className="space-y-3.5 text-sm">
        {/* Strength */}
        <div className="flex gap-2.5">
          <Sparkles size={16} className="text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-emerald-800 text-xs uppercase tracking-wider block">Strength</span>
            <p className="mt-0.5 text-xs text-[var(--color-ink-700)] leading-relaxed">{strength}</p>
          </div>
        </div>

        {/* Weakness */}
        <div className="flex gap-2.5">
          <HelpCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-red-800 text-xs uppercase tracking-wider block">Weakness</span>
            <p className="mt-0.5 text-xs text-[var(--color-ink-700)] leading-relaxed">{weakness}</p>
          </div>
        </div>

        {/* Recommendation */}
        <div className="flex gap-2.5 rounded-lg bg-[var(--color-primary-50)]/50 p-2.5 border border-[var(--color-primary-100)]/40">
          <Lightbulb size={16} className="text-[var(--color-primary-500)] shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-[var(--color-primary-700)] text-[11px] uppercase tracking-wider block">Architect Recommendation</span>
            <p className="mt-0.5 text-xs text-[var(--color-primary-900)] leading-relaxed font-medium">{recommendation}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
