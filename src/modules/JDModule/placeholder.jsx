import ModulePlaceholder from '@/components/ui/ModulePlaceholder';
import { JD_MODULE_META } from './constants';

// ==================================================
// TEAM INTEGRATION START
// Replace only the component below. Do NOT modify parent layout.
// ==================================================
export default function JDModulePlaceholder() {
  return (
    <ModulePlaceholder
      moduleName={JD_MODULE_META.name}
      owner={JD_MODULE_META.owner}
      mission={JD_MODULE_META.mission}
    />
  );
}
// ==================================================
// TEAM INTEGRATION END
// ==================================================
