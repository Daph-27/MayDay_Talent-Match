import Card from '@/components/ui/Card';
import CircularScore from '@/components/ui/CircularScore';
import Badge from '@/components/ui/Badge';
import { TrendingUp } from 'lucide-react';

export default function OverallScoreCard({ score = 0 }) {
  return (
    <Card className="flex flex-col items-center gap-4 p-8 text-center animate-in">
      <Badge tone="primary" icon={TrendingUp}>Overall Match Score</Badge>
      <CircularScore value={score} size={176} strokeWidth={14} />
      <p className="max-w-[220px] text-sm text-[var(--color-ink-500)]">
        Based on your profile against this job posting's requirements.
      </p>
    </Card>
  );
}
