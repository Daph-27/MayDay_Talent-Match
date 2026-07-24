import { AlertCircle } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function MissingSkillsCard({ missing = [] }) {
  return (
    <Card className="p-6 animate-in">
      <h3 className="mb-4 font-display text-base font-semibold text-[var(--color-ink-900)]">Missing skills</h3>
      <ul className="space-y-2.5">
        {missing.map((s) => (
          <li key={s} className="flex items-center gap-2 text-sm text-[var(--color-ink-700)]">
            <AlertCircle size={16} className="shrink-0 text-[var(--color-warning-500)]" />
            {s}
          </li>
        ))}
      </ul>
    </Card>
  );
}
