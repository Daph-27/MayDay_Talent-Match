import { Lightbulb } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function RecommendationsCard({ recommendations = [] }) {
  return (
    <Card className="p-6 animate-in">
      <div className="mb-4 flex items-center gap-2">
        <Lightbulb size={17} className="text-[var(--color-primary-600)]" />
        <h3 className="font-display text-base font-semibold text-[var(--color-ink-900)]">Recommendations</h3>
      </div>
      <ul className="space-y-3">
        {recommendations.map((r, i) => (
          <li key={i} className="flex gap-3 text-sm text-[var(--color-ink-700)]">
            <span className="font-mono text-xs text-[var(--color-primary-500)]">{String(i + 1).padStart(2, '0')}</span>
            {r}
          </li>
        ))}
      </ul>
    </Card>
  );
}
