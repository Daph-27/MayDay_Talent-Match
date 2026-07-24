import ModulePage from './ModulePage';
import ResumeModule from '@/modules/ResumeModule';
import { RESUME_MODULE_META } from '@/modules/ResumeModule/constants';

export default function ResumeAnalysisPage() {
  return (
    <ModulePage
      title="Resume Analysis"
      description="Upload a resume to extract technologies, skills, and technical signal."
      moduleName={RESUME_MODULE_META.name}
      owner={RESUME_MODULE_META.owner}
    >
      <ResumeModule />
    </ModulePage>
  );
}
