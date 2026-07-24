import { useNavigate } from 'react-router-dom';
import { FileText, FileSearch, UserCircle2, ShieldCheck, Target, Sparkles, ArrowUpRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import EmptyState from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';

const QUICK_ACTIONS = [
  { label: 'Upload Resume', icon: FileText, path: '/dashboard/resume-analysis' },
  { label: 'Upload JD', icon: FileSearch, path: '/dashboard/jd-analysis' },
  { label: 'Build Profile', icon: UserCircle2, path: '/dashboard/profile' },
  { label: 'Start Talent Check', icon: ShieldCheck, path: '/dashboard/talent-check' },
  { label: 'Start Skill Match', icon: Target, path: '/dashboard/skill-match' },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Hero */}
      <Card className="gradient-brand relative overflow-hidden p-7 text-white sm:p-9">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <Sparkles size={12} /> Welcome back
            </div>
            <h1 className="font-display text-2xl font-semibold sm:text-[28px]">
              Hi {user?.name || 'there'}, let's see how you match.
            </h1>
            <p className="mt-1.5 max-w-lg text-sm text-white/80">
              Upload a job description and your resume to get a full readiness score across
              all 12 RADIX skillsets.
            </p>
          </div>
          <Button
            variant="secondary"
            size="lg"
            icon={ArrowUpRight}
            iconPosition="right"
            onClick={() => navigate('/dashboard/skill-match')}
            className="shrink-0 bg-white/95 text-[var(--color-primary-700)] hover:bg-white"
          >
            Start Skill Match
          </Button>
        </div>
      </Card>

      {/* Quick stats */}
      <section>
        <SectionHeader title="Your snapshot" className="mb-4" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Uploaded Resume" value="Not yet" icon={FileText} />
          <StatCard label="Uploaded JD" value="Not yet" icon={FileSearch} />
          <StatCard label="Profile Completion" value="68%" delta="+12%" icon={UserCircle2} />
          <StatCard label="Latest Match Score" value="—" icon={Target} />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Quick actions */}
        <section className="lg:col-span-2">
          <SectionHeader title="Quick actions" className="mb-4" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {QUICK_ACTIONS.map(({ label, icon: Icon, path }) => (
              <Card
                key={label}
                interactive
                className="flex items-center gap-3 p-4"
                onClick={() => navigate(path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate(path)}
              >
                <div className="rounded-[var(--radius-sm)] bg-[var(--color-primary-50)] p-2.5 text-[var(--color-primary-600)]">
                  <Icon size={18} strokeWidth={2} />
                </div>
                <span className="text-sm font-medium text-[var(--color-ink-900)]">{label}</span>
                <ArrowUpRight size={15} className="ml-auto text-[var(--color-ink-300)]" />
              </Card>
            ))}
          </div>

          <div className="mt-4">
            <Card className="p-5">
              <p className="mb-1 text-sm font-medium text-[var(--color-ink-900)]">Profile completion</p>
              <ProgressBar value={68} label="Basic details, skills, and one certification added" />
            </Card>
          </div>
        </section>

        {/* Recent activity */}
        <section>
          <SectionHeader title="Recent activity" className="mb-4" />
          <Card className="p-2">
            <EmptyState
              title="No activity yet"
              description="Upload a resume or JD to see your recent activity appear here."
              actionLabel="Upload Resume"
              onAction={() => navigate('/dashboard/resume-analysis')}
            />
          </Card>
        </section>
      </div>
    </div>
  );
}
