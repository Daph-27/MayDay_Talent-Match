import ModulePage from './ModulePage';
import CandidateProfileModule from '@/modules/CandidateProfileModule';
import { PROFILE_MODULE_META } from '@/modules/CandidateProfileModule/constants';

export default function CandidateProfilePage() {
  return (
    <ModulePage
      title="Candidate Profile"
      description="Build a full profile: basic details, skills, hackathons, certifications, and preferred roles."
      moduleName={PROFILE_MODULE_META.name}
      owner={PROFILE_MODULE_META.owner}
    >
      <CandidateProfileModule />
    </ModulePage>
  );
}
