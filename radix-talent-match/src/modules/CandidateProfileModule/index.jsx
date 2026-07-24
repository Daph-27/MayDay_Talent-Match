import { FormProvider } from 'react-hook-form';
import { SkeletonPage } from '@/components/ui/Skeleton';
import CompletenessHeader from './components/CompletenessHeader';
import CollapsibleSection from './components/CollapsibleSection';
import PersonalInfoSection from './components/PersonalInfoSection';
import AcademicInfoSection from './components/AcademicInfoSection';
import ProfessionalLinksSection from './components/ProfessionalLinksSection';
import TechnicalSkillsSection from './components/TechnicalSkillsSection';
import SoftSkillsSection from './components/SoftSkillsSection';
import LanguagesSection from './components/LanguagesSection';
import ProjectsSection from './components/ProjectsSection';
import HackathonsSection from './components/HackathonsSection';
import InternshipsSection from './components/InternshipsSection';
import CertificationsSection from './components/CertificationsSection';
import AchievementsSection from './components/AchievementsSection';
import PreferredRolesSection from './components/PreferredRolesSection';
import ResumeUploadSection from './components/ResumeUploadSection';
import ProfileSummarySection from './components/ProfileSummarySection';
import Toast from './components/Toast';
import { useCandidateProfile } from './hooks/useCandidateProfile';

export default function CandidateProfileModule() {
  const {
    methods,
    loading,
    isSaving,
    isDirty,
    errors,
    openSections,
    completenessInfo,
    toast,
    setToast,
    toggleSection,
    saveProfile,
    handleUploadResume,
    handleRemoveResume,
    handleExportJson,
  } = useCandidateProfile();

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonPage />
      </div>
    );
  }

  const { sections } = completenessInfo || {};

  return (
    <FormProvider {...methods}>
      <div className="space-y-6 animate-in pb-12">
        {/* Top Completeness & Actions Header */}
        <CompletenessHeader
          completenessInfo={completenessInfo}
          isSaving={isSaving}
          isDirty={isDirty}
          onSave={saveProfile}
          onExportJson={handleExportJson}
        />

        {/* 14 Collapsible Sections Form Container */}
        <form onSubmit={saveProfile} className="space-y-4" noValidate>
          {/* Section 1: Personal Information */}
          <CollapsibleSection
            id="personal-info"
            number={1}
            title="Personal Information"
            subtitle="Your basic contact details and location"
            isOpen={openSections[1]}
            onToggle={() => toggleSection(1)}
            isCompleted={sections?.personal_info?.completed}
            errorCount={errors.name || errors.email ? 1 : 0}
            isSaving={isSaving}
          >
            <PersonalInfoSection register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 2: Academic Information */}
          <CollapsibleSection
            id="academic-info"
            number={2}
            title="Academic Information"
            subtitle="Degree, college, CGPA, and graduation year"
            isOpen={openSections[2]}
            onToggle={() => toggleSection(2)}
            isCompleted={sections?.academic_info?.completed}
            errorCount={errors.education ? 1 : 0}
            isSaving={isSaving}
          >
            <AcademicInfoSection register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 3: Professional Links */}
          <CollapsibleSection
            id="professional-links"
            number={3}
            title="Professional Links"
            subtitle="GitHub, LinkedIn, and portfolio URLs"
            isOpen={openSections[3]}
            onToggle={() => toggleSection(3)}
            isCompleted={sections?.professional_links?.completed}
            errorCount={errors.links ? 1 : 0}
            isSaving={isSaving}
          >
            <ProfessionalLinksSection register={methods.register} />
          </CollapsibleSection>

          {/* Section 4: Technical Skills */}
          <CollapsibleSection
            id="technical-skills"
            number={4}
            title="Technical Skills"
            subtitle="Categorized skills with proficiency, evidence, and source"
            isOpen={openSections[4]}
            onToggle={() => toggleSection(4)}
            isCompleted={sections?.technical_skills?.completed}
            errorCount={errors.skills ? Object.keys(errors.skills).length : 0}
            isSaving={isSaving}
          >
            <TechnicalSkillsSection control={methods.control} register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 5: Soft Skills */}
          <CollapsibleSection
            id="soft-skills"
            number={5}
            title="Soft Skills"
            subtitle="Leadership, teamwork, and communication competencies"
            isOpen={openSections[5]}
            onToggle={() => toggleSection(5)}
            isCompleted={sections?.soft_skills?.completed}
            errorCount={0}
            isSaving={isSaving}
          >
            <SoftSkillsSection control={methods.control} />
          </CollapsibleSection>

          {/* Section 6: Languages */}
          <CollapsibleSection
            id="languages"
            number={6}
            title="Languages Spoken"
            subtitle="Languages you speak or write fluently"
            isOpen={openSections[6]}
            onToggle={() => toggleSection(6)}
            isCompleted={sections?.languages?.completed}
            errorCount={0}
            isSaving={isSaving}
          >
            <LanguagesSection control={methods.control} />
          </CollapsibleSection>

          {/* Section 7: Projects */}
          <CollapsibleSection
            id="projects"
            number={7}
            title="Projects"
            subtitle="Software engineering projects and tech stack used"
            isOpen={openSections[7]}
            onToggle={() => toggleSection(7)}
            isCompleted={sections?.projects?.completed}
            errorCount={errors.projects ? Object.keys(errors.projects).length : 0}
            isSaving={isSaving}
          >
            <ProjectsSection control={methods.control} register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 8: Hackathons */}
          <CollapsibleSection
            id="hackathons"
            number={8}
            title="Hackathons"
            subtitle="Hackathons, competitions, and standings (Winner, Finalist, Participant)"
            isOpen={openSections[8]}
            onToggle={() => toggleSection(8)}
            isCompleted={sections?.hackathons?.completed}
            errorCount={errors.hackathons ? Object.keys(errors.hackathons).length : 0}
            isSaving={isSaving}
          >
            <HackathonsSection control={methods.control} register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 9: Internships */}
          <CollapsibleSection
            id="internships"
            number={9}
            title="Internships & Work Experience"
            subtitle="Roles, companies, and achievements"
            isOpen={openSections[9]}
            onToggle={() => toggleSection(9)}
            isCompleted={sections?.internships?.completed}
            errorCount={errors.internships ? Object.keys(errors.internships).length : 0}
            isSaving={isSaving}
          >
            <InternshipsSection control={methods.control} register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 10: Certifications */}
          <CollapsibleSection
            id="certifications"
            number={10}
            title="Certifications"
            subtitle="Professional certifications and credentials"
            isOpen={openSections[10]}
            onToggle={() => toggleSection(10)}
            isCompleted={sections?.certifications?.completed}
            errorCount={errors.certifications ? Object.keys(errors.certifications).length : 0}
            isSaving={isSaving}
          >
            <CertificationsSection control={methods.control} register={methods.register} errors={errors} />
          </CollapsibleSection>

          {/* Section 11: Achievements */}
          <CollapsibleSection
            id="achievements"
            number={11}
            title="Achievements & Honors"
            subtitle="Competitive coding ranks, publications, and awards"
            isOpen={openSections[11]}
            onToggle={() => toggleSection(11)}
            isCompleted={sections?.achievements?.completed}
            errorCount={0}
            isSaving={isSaving}
          >
            <AchievementsSection control={methods.control} />
          </CollapsibleSection>

          {/* Section 12: Preferred Roles */}
          <CollapsibleSection
            id="preferred-roles"
            number={12}
            title="Preferred Roles"
            subtitle="Target job positions for AI match customization"
            isOpen={openSections[12]}
            onToggle={() => toggleSection(12)}
            isCompleted={sections?.preferred_roles?.completed}
            errorCount={0}
            isSaving={isSaving}
          >
            <PreferredRolesSection control={methods.control} />
          </CollapsibleSection>

          {/* Section 13: Resume Upload */}
          <CollapsibleSection
            id="resume-upload"
            number={13}
            title="Resume Upload"
            subtitle="PDF or DOCX upload with Supabase Storage integration"
            isOpen={openSections[13]}
            onToggle={() => toggleSection(13)}
            isCompleted={sections?.resume?.completed}
            errorCount={0}
            isSaving={isSaving}
          >
            <ResumeUploadSection
              cvFile={methods.watch('cv_file')}
              onUploadResume={handleUploadResume}
              onRemoveResume={handleRemoveResume}
            />
          </CollapsibleSection>

          {/* Section 14: Profile Summary & Contract Output */}
          <CollapsibleSection
            id="profile-summary"
            number={14}
            title="Profile Summary & Output JSON"
            subtitle="Visual completion breakdown and live JSON data payload"
            isOpen={openSections[14]}
            onToggle={() => toggleSection(14)}
            isCompleted={true}
            errorCount={0}
            isSaving={isSaving}
          >
            <ProfileSummarySection
              formData={methods.watch()}
              completenessInfo={completenessInfo}
            />
          </CollapsibleSection>
        </form>

        {/* Toast Notifications */}
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </FormProvider>
  );
}
