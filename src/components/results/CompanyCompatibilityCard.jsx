import Card from '@/components/ui/Card';
import CircularScore from '@/components/ui/CircularScore';

export default function CompanyCompatibilityCard({ company = 'Valencia Global', score = 0 }) {
  return (
    <Card className="flex items-center gap-5 p-6 animate-in">
      <CircularScore value={score} size={84} strokeWidth={8} />
      <div>
        <p className="text-sm font-medium text-[var(--color-ink-500)]">Company compatibility</p>
        <p className="font-display text-base font-semibold text-[var(--color-ink-900)]">{company}</p>
      </div>
    </Card>
  );
}
