import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Compass, Lightbulb } from 'lucide-react';

export default function RoadmapCard({ roadmap }) {
  const { high = [], medium = [], low = [] } = roadmap || {};

  const renderSection = (items, priority, tone) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge tone={tone} className="text-[10px] py-0.5 uppercase tracking-wider font-semibold">
            {priority} Priority
          </Badge>
        </div>
        <div className="space-y-2 pl-1">
          {items.map((item, idx) => (
            <div key={idx} className="bg-[var(--color-ink-50)]/50 border border-[var(--color-border)] rounded-[var(--radius-md)] p-3 text-xs leading-relaxed">
              <div className="font-semibold text-[var(--color-ink-900)] flex items-center gap-1.5">
                <Lightbulb size={13} className="text-[var(--color-primary-500)]" />
                {item.topic}
              </div>
              <p className="mt-1 text-[var(--color-ink-500)]">{item.reason}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Card className="p-5 bg-white border-[var(--color-border)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-3 mb-4">
        <Compass className="text-[var(--color-primary-500)]" size={18} />
        <h4 className="font-display text-sm font-semibold text-[var(--color-ink-900)]">
          Employability Roadmap & Skill Upgrades
        </h4>
      </div>

      <div className="space-y-5">
        {renderSection(high, 'High', 'error')}
        {renderSection(medium, 'Medium', 'warning')}
        {renderSection(low, 'Low', 'primary')}
      </div>
    </Card>
  );
}
