import ModulePage from './ModulePage';
import SkillMatchModule from '@/modules/SkillMatchModule';
import { SKILL_MATCH_MODULE_META } from '@/modules/SkillMatchModule/constants';

export default function SkillMatchPage() {
  return (
    <ModulePage
      title="Skill Match"
      description="See exactly how well you match one specific job posting, with a score and a gap list."
      moduleName={SKILL_MATCH_MODULE_META.name}
      owner={SKILL_MATCH_MODULE_META.owner}
    >
      <SkillMatchModule />
    </ModulePage>
  );
}
