import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { User, Briefcase, GraduationCap, MapPin } from 'lucide-react';

export default function SummaryCard({ profile }) {
  const preferredRoles = Array.isArray(profile?.preferred_roles) ? profile.preferred_roles : [];

  return (
    <Card className="p-6 bg-gradient-to-br from-white via-[var(--color-primary-50)]/20 to-white border-[var(--color-primary-100)] flex flex-col md:flex-row items-center gap-6">
      {/* Avatar */}
      <div className="shrink-0">
        <Avatar name={profile?.name || 'Candidate'} size={80} className="border-4 border-white shadow-[var(--shadow-md)]" />
      </div>

      {/* Info details */}
      <div className="flex-1 space-y-3.5 w-full">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--color-ink-900)] text-center md:text-left">
            {profile?.name || 'Candidate'}
          </h2>
          {profile?.location && (
            <div className="flex items-center justify-center md:justify-start gap-1 text-xs text-[var(--color-ink-500)] mt-0.5 font-medium">
              <MapPin size={13} />
              <span>{profile.location}</span>
            </div>
          )}
        </div>

        {/* Education & Experience Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2 text-[var(--color-ink-700)]">
            <GraduationCap size={15} className="text-[var(--color-primary-500)] shrink-0" />
            <span className="truncate">
              <strong>Education:</strong> {profile?.education || 'Not specified'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[var(--color-ink-700)]">
            <Briefcase size={15} className="text-[var(--color-primary-500)] shrink-0" />
            <span className="truncate">
              <strong>GPA/CGPA:</strong> {profile?.cgpa || 'N/A'} (Grad Year: {profile?.graduation_year || 'N/A'})
            </span>
          </div>
        </div>

        {/* Preferred Roles */}
        {preferredRoles.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-xs font-semibold text-[var(--color-ink-500)] mr-1">Target Roles:</span>
            {preferredRoles.map((role, idx) => (
              <Badge key={idx} tone="primary" className="text-[10px] py-0.5">
                {role}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Profile Completion Side Badge */}
      <div className="w-full md:w-48 bg-white border border-[var(--color-border)] rounded-[var(--radius-md)] p-4 space-y-2">
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-[var(--color-ink-700)]">Profile Setup</span>
          <span className="text-[var(--color-primary-600)]">{profile?.profile_completeness || 0}%</span>
        </div>
        <ProgressBar value={profile?.profile_completeness || 0} showValue={false} className="h-2" />
      </div>
    </Card>
  );
}
