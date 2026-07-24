import ModulePage from './ModulePage';
import TalentCheckModule from '@/modules/TalentCheckModule';
import { TALENT_CHECK_MODULE_META } from '@/modules/TalentCheckModule/constants';

export default function TalentCheckPage() {
  return (
    <ModulePage
      title="Talent Check"
      description="Compare your profile against a company's expected bar across all 12 RADIX skillsets."
      moduleName={TALENT_CHECK_MODULE_META.name}
      owner={TALENT_CHECK_MODULE_META.owner}
    >
      <TalentCheckModule />
    </ModulePage>
  );
}
