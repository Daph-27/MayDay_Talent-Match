import ModulePlaceholder from '@/components/ui/ModulePlaceholder';
import { PROFILE_MODULE_META } from './constants';

// ==================================================
// TEAM INTEGRATION START
// Replace only the component below. Do NOT modify parent layout.
// ==================================================
export default function CandidateProfileModulePlaceholder() {
  return (
    <ModulePlaceholder
      moduleName={PROFILE_MODULE_META.name}
      owner={PROFILE_MODULE_META.owner}
      mission={PROFILE_MODULE_META.mission}
    />
  );
}
// ==================================================
// TEAM INTEGRATION END
// ==================================================
