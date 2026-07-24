import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';

export default function ProfileSummaryCard({ name, summary }) {
  return (
    <Card className="p-6 animate-in">
      <div className="flex items-center gap-3">
        <Avatar name={name} size={40} />
        <div>
          <p className="font-display text-base font-semibold text-[var(--color-ink-900)]">{name}</p>
          <p className="text-xs text-[var(--color-ink-500)]">Profile summary</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-700)]">{summary}</p>
    </Card>
  );
}
