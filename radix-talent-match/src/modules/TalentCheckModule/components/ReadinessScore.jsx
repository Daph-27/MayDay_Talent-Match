import CircularScore from '@/components/ui/CircularScore';
import { CheckCircle2, XCircle, AlertTriangle, Target } from 'lucide-react';

export default function ReadinessScore({ overallScore, isReady, threshold, company, metCount, gapCount }) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8 p-6 rounded-[var(--radius-xl)] bg-gradient-to-br from-[var(--color-ink-900)] to-[#1a1b2e] text-white overflow-hidden relative">
      {/* Decorative glow */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-violet-400 via-fuchsia-300 to-pink-300 pointer-events-none" />

      {/* Score gauge */}
      <div className="relative z-10 shrink-0">
        <CircularScore
          value={overallScore}
          size={140}
          strokeWidth={12}
          sublabel="Readiness"
        />
      </div>

      {/* Details */}
      <div className="relative z-10 flex-1 space-y-4 text-center md:text-left">
        {/* Verdict Badge */}
        <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold border ${
          isReady
            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
            : 'bg-red-500/20 border-red-500/40 text-red-300'
        }`}>
          {isReady
            ? <><CheckCircle2 size={16} /> Meets {company.name} Bar</>
            : <><XCircle size={16} /> Below {company.name} Bar</>
          }
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            {overallScore}% Overall Readiness
          </h3>
          <div className="flex items-center justify-center md:justify-start gap-1.5 mt-1 text-xs text-white/50">
            <Target size={13} />
            <span>
              Ready threshold: <strong className="text-white/80">{threshold}%</strong>
              {' '}— {isReady ? `${overallScore - threshold}% above target` : `${threshold - overallScore}% below target`}
            </span>
          </div>
        </div>

        {/* Summary stats */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
            <CheckCircle2 size={14} /> {metCount} / 12 skillsets met
          </div>
          {gapCount > 0 && (
            <div className="flex items-center gap-1.5 font-semibold text-red-400">
              <AlertTriangle size={14} /> {gapCount} skillset{gapCount > 1 ? 's' : ''} with gap
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
