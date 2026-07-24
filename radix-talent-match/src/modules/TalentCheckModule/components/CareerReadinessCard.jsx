import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { Target } from 'lucide-react';

export default function CareerReadinessCard({ roles = [] }) {
  return (
    <Card className="p-5 bg-white border-[var(--color-border)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-3 mb-4">
        <Target className="text-[var(--color-primary-500)]" size={18} />
        <h4 className="font-display text-sm font-semibold text-[var(--color-ink-900)]">
          Target Role Compatibility Checks
        </h4>
      </div>

      {roles.length === 0 ? (
        <p className="text-xs text-[var(--color-ink-500)] italic text-center py-4">
          Add Preferred Roles in your Candidate Profile to run matching evaluations.
        </p>
      ) : (
        <div className="space-y-4">
          {roles.map((item, index) => {
            const tone = item.score >= 80 ? 'success' : item.score >= 60 ? 'warning' : 'neutral';
            return (
              <div key={index} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--color-ink-900)]">{item.role}</span>
                  <Badge tone={tone}>
                    {item.score}% Match
                  </Badge>
                </div>
                <ProgressBar value={item.score} showValue={false} className="h-1.5" />
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
