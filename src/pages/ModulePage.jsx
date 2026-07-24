import Breadcrumb from '@/components/ui/Breadcrumb';
import SectionHeader from '@/components/ui/SectionHeader';
import IntegrationContainer from '@/components/ui/IntegrationContainer';

/**
 * Shared page chrome for every module route (breadcrumb, header,
 * integration container). Each route file passes in its own module's
 * component and metadata — this file never imports a module directly.
 */
export default function ModulePage({ title, description, moduleName, owner, children }) {
  return (
    <div className="animate-in space-y-6">
      <Breadcrumb items={[{ label: 'Dashboard', path: '/dashboard' }, { label: title }]} />
      <SectionHeader eyebrow="Module" title={title} description={description} />
      <IntegrationContainer moduleName={moduleName} owner={owner}>
        {children}
      </IntegrationContainer>
    </div>
  );
}
