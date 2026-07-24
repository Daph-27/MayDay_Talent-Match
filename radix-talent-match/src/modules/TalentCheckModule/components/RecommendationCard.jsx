import Card from '@/components/ui/Card';
import { ArrowRight, Lightbulb } from 'lucide-react';

export default function RecommendationCard({ title, action }) {
  return (
    <div className="flex gap-3 items-start border-l-2 border-[var(--color-primary-500)] pl-4 py-1">
      <div className="rounded-full bg-[var(--color-primary-50)] p-1 text-[var(--color-primary-600)]">
        <Lightbulb size={14} />
      </div>
      <div>
        <span className="text-xs font-semibold text-[var(--color-ink-900)] block">{title}</span>
        <p className="mt-0.5 text-xs text-[var(--color-ink-500)] leading-relaxed">{action}</p>
      </div>
    </div>
  );
}
