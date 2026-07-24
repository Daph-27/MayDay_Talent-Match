import { Sparkles } from 'lucide-react';

export default function StrengthCard({ title, detail }) {
  return (
    <div className="flex gap-3 items-start border-l-2 border-emerald-500 pl-4 py-1">
      <div className="rounded-full bg-emerald-50 p-1 text-emerald-600">
        <Sparkles size={14} />
      </div>
      <div>
        <span className="text-xs font-semibold text-[var(--color-ink-900)] block">{title}</span>
        <p className="mt-0.5 text-xs text-[var(--color-ink-500)] leading-relaxed">{detail}</p>
      </div>
    </div>
  );
}
