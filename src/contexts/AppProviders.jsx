import { AuthProvider } from './AuthContext';
import { ResumeProvider } from './ResumeContext';
import { JDProvider } from './JDContext';
import { ProfileProvider } from './ProfileContext';
import { ResultProvider } from './ResultContext';

/**
 * Composes every context provider once at the app root.
 * Add new global contexts here rather than nesting them in main.jsx.
 */
export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ResumeProvider>
        <JDProvider>
          <ProfileProvider>
            <ResultProvider>{children}</ResultProvider>
          </ProfileProvider>
        </JDProvider>
      </ResumeProvider>
    </AuthProvider>
  );
}
