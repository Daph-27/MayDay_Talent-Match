import { useState } from 'react';
import { CheckCircle2, Circle, Copy, Check } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function ProfileSummarySection({ formData, completenessInfo }) {
  const [copied, setCopied] = useState(false);
  const jsonString = JSON.stringify(formData, null, 2);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sectionsList = Object.values(completenessInfo?.sections || {});

  return (
    <div className="space-y-6">
      {/* Section Completion Overview */}
      <div>
        <h4 className="font-display text-sm font-semibold text-[var(--color-ink-900)] mb-3">
          14-Section Completion Breakdown
        </h4>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {sectionsList.map((sec, i) => (
            <div
              key={i}
              className={`flex items-center justify-between rounded-[var(--radius-md)] border p-3 text-xs ${
                sec.completed
                  ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
                  : 'border-[var(--color-border)] bg-white text-[var(--color-ink-500)]'
              }`}
            >
              <div className="flex items-center gap-2">
                {sec.completed ? (
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                ) : (
                  <Circle size={15} className="text-slate-300 shrink-0" />
                )}
                <span className="font-medium">{sec.label}</span>
              </div>
              <span className="font-mono text-[11px]">+{sec.weight}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Generated JSON Data Contract Preview */}
      <Card className="p-4 bg-[var(--color-ink-950)] text-white font-mono text-xs overflow-hidden">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
          <span className="text-white/60 text-[11px] font-sans">Generated Contract JSON Output</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleCopyJson}
            className="text-white/80 hover:bg-white/10 h-7 px-2 text-xs"
          >
            {copied ? <Check size={12} className="mr-1 text-emerald-400" /> : <Copy size={12} className="mr-1" />}
            {copied ? 'Copied' : 'Copy JSON'}
          </Button>
        </div>
        <pre className="max-h-72 overflow-auto text-emerald-400 leading-relaxed scrollbar-thin">
          {jsonString}
        </pre>
      </Card>
    </div>
  );
}
