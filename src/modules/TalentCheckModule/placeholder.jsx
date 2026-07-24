import ModulePlaceholder from '@/components/ui/ModulePlaceholder';
import { TALENT_CHECK_MODULE_META } from './constants';

// ==================================================
// TEAM INTEGRATION START
// Replace only the component below. Do NOT modify parent layout.
// ==================================================
export default function TalentCheckModulePlaceholder() {
  return (
    <ModulePlaceholder
      moduleName={TALENT_CHECK_MODULE_META.name}
      owner={TALENT_CHECK_MODULE_META.owner}
      mission={TALENT_CHECK_MODULE_META.mission}
    />
  );
}
// ==================================================
// TEAM INTEGRATION END
// ==================================================
