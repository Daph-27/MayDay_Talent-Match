import ModulePlaceholder from '@/components/ui/ModulePlaceholder';
import { SKILL_MATCH_MODULE_META } from './constants';

// ==================================================
// TEAM INTEGRATION START
// Replace only the component below. Do NOT modify parent layout.
// ==================================================
export default function SkillMatchModulePlaceholder() {
  return (
    <ModulePlaceholder
      moduleName={SKILL_MATCH_MODULE_META.name}
      owner={SKILL_MATCH_MODULE_META.owner}
      mission={SKILL_MATCH_MODULE_META.mission}
    />
  );
}
// ==================================================
// TEAM INTEGRATION END
// ==================================================
