import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import ProgressBar from '@/components/ui/ProgressBar';

export default function SkillBreakdownCard({ skills = [] }) {
  return (
    <Card className="p-6 animate-in">
      <SectionHeader title="Skill breakdown" description="Across all 12 RADIX skillsets" className="mb-5" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skills.map((s) => (
          <ProgressBar key={s.skill} label={s.skill} value={s.score} />
        ))}
      </div>
    </Card>
  );
}
