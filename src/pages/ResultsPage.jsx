import Breadcrumb from '@/components/ui/Breadcrumb';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import { Download } from 'lucide-react';
import OverallScoreCard from '@/components/results/OverallScoreCard';
import SkillBreakdownCard from '@/components/results/SkillBreakdownCard';
import StrengthsCard from '@/components/results/StrengthsCard';
import MissingSkillsCard from '@/components/results/MissingSkillsCard';
import RecommendationsCard from '@/components/results/RecommendationsCard';
import ProfileSummaryCard from '@/components/results/ProfileSummaryCard';
import CompanyCompatibilityCard from '@/components/results/CompanyCompatibilityCard';
import { mockResults } from '@/mock/results.mock';
import { mockProfile } from '@/mock/profile.mock';

// This page renders shape only — no backend, no AI, no real data.
// Every widget below is driven by mock/results.mock.js until Talent Check
// and Skill Match modules populate a real MatchResult object.
export default function ResultsPage() {
  const r = mockResults;

  return (
    <div className="animate-in space-y-6">
      <Breadcrumb items={[{ label: 'Dashboard', path: '/dashboard' }, { label: 'Results' }]} />
      <SectionHeader
        eyebrow="Match Result"
        title="Your match result"
        description="A sample result screen — every number here is placeholder data."
        action={
          <Button variant="secondary" icon={Download}>
            Export report
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <OverallScoreCard score={r.overallScore} />
        </div>
        <div className="lg:col-span-2">
          <SkillBreakdownCard skills={r.skillBreakdown} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <StrengthsCard strengths={r.strengths} />
        <MissingSkillsCard missing={r.missingSkills} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecommendationsCard recommendations={r.recommendations} />
        </div>
        <div className="space-y-6">
          <ProfileSummaryCard name={mockProfile.fullName} summary={r.profileSummary} />
          <CompanyCompatibilityCard score={r.companyCompatibility} />
        </div>
      </div>
    </div>
  );
}
