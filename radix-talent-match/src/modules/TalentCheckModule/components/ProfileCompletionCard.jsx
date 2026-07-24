import Card from '@/components/ui/Card';
import CircularScore from '@/components/ui/CircularScore';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ProfileCompletionCard({ completionScore, missingItems = [] }) {
  return (
    <Card className="p-5 bg-white border-[var(--color-border)] flex flex-col md:flex-row items-center gap-6">
      <div className="flex flex-col items-center gap-2 shrink-0">
        <CircularScore value={completionScore} size={96} strokeWidth={8} />
        <span className="text-[10px] font-semibold text-[var(--color-ink-500)] uppercase tracking-wider">
          Profile Status
        </span>
      </div>

      <div className="flex-1 space-y-3">
        <h4 className="font-display text-sm font-semibold text-[var(--color-ink-900)]">
          Profile Completeness Checklist
        </h4>

        {missingItems.length === 0 ? (
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-[var(--radius-md)] p-3">
            <CheckCircle2 size={16} />
            Excellent! Your profile is complete and optimized for employer verification.
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--color-ink-500)]">
              Complete these missing sections to improve your overall talent match scores:
            </p>
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-[11px] text-[var(--color-ink-700)] font-medium">
              {missingItems.map((item, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <AlertCircle size={12} className="text-amber-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
}
