import { AlertTriangle } from 'lucide-react';

export default function WeaknessCard({ title, detail }) {
  return (
    <div className="flex gap-3 items-start border-l-2 border-red-500 pl-4 py-1">
      <div className="rounded-full bg-red-50 p-1 text-red-600">
        <AlertTriangle size={14} />
      </div>
      <div>
        <span className="text-xs font-semibold text-[var(--color-ink-900)] block">{title}</span>
        <p className="mt-0.5 text-xs text-[var(--color-ink-500)] leading-relaxed">{detail}</p>
      </div>
    </div>
  );
}
