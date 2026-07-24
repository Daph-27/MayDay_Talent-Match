import CircularScore from '@/components/ui/CircularScore';
import Card from '@/components/ui/Card';
import { cn } from '@/utils/cn';

export default function TalentScoreCard({ title, score, strength, weakness, className }) {
  return (
    <Card className={cn('p-5 flex flex-col sm:flex-row items-center gap-5 bg-white transition-shadow hover:shadow-md', className)}>
      <CircularScore value={score} size={88} strokeWidth={8} />

      <div className="flex-1 space-y-2 text-center sm:text-left">
        <h4 className="font-display text-base font-bold text-[var(--color-ink-900)]">
          {title}
        </h4>

        <div className="text-xs space-y-1">
          <p className="text-[var(--color-ink-700)]">
            <span className="font-semibold text-emerald-600">✓ Strength:</span> {strength}
          </p>
          <p className="text-[var(--color-ink-500)]">
            <span className="font-semibold text-red-500">⚠ Gap:</span> {weakness}
          </p>
        </div>
      </div>
    </Card>
  );
}
