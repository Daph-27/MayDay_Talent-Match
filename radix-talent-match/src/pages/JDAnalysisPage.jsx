import ModulePage from './ModulePage';
import JDModule from '@/modules/JDModule';
import { JD_MODULE_META } from '@/modules/JDModule/constants';

export default function JDAnalysisPage() {
  return (
    <ModulePage
      title="JD Analysis"
      description="Upload a job description and extract the skills and technologies it requires."
      moduleName={JD_MODULE_META.name}
      owner={JD_MODULE_META.owner}
    >
      <JDModule />
    </ModulePage>
  );
}
