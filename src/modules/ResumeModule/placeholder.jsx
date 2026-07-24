import ModulePlaceholder from '@/components/ui/ModulePlaceholder';
import { RESUME_MODULE_META } from './constants';

// ==================================================
// TEAM INTEGRATION START
// Replace only the component below. Do NOT modify parent layout.
// ==================================================
export default function ResumeModulePlaceholder() {
  return (
    <ModulePlaceholder
      moduleName={RESUME_MODULE_META.name}
      owner={RESUME_MODULE_META.owner}
      mission={RESUME_MODULE_META.mission}
    />
  );
}
// ==================================================
// TEAM INTEGRATION END
// ==================================================
