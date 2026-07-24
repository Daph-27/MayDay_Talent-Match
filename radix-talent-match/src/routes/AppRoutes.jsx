import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import ProtectedRoute from './ProtectedRoute';
import LoginPage from '@/pages/LoginPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { SkeletonPage } from '@/components/ui/Skeleton';

// Every module route is code-split so five teams' work never bloats a
// shared initial bundle — each page (and the module it wraps) loads on demand.
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const JDAnalysisPage = lazy(() => import('@/pages/JDAnalysisPage'));
const ResumeAnalysisPage = lazy(() => import('@/pages/ResumeAnalysisPage'));
const CandidateProfilePage = lazy(() => import('@/pages/CandidateProfilePage'));
const TalentCheckPage = lazy(() => import('@/pages/TalentCheckPage'));
const SkillMatchPage = lazy(() => import('@/pages/SkillMatchPage'));
const ResultsPage = lazy(() => import('@/pages/ResultsPage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));

function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <SkeletonPage />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/jd-analysis" element={<JDAnalysisPage />} />
            <Route path="/dashboard/resume-analysis" element={<ResumeAnalysisPage />} />
            <Route path="/dashboard/profile" element={<CandidateProfilePage />} />
            <Route path="/dashboard/talent-check" element={<TalentCheckPage />} />
            <Route path="/dashboard/skill-match" element={<SkillMatchPage />} />
            <Route path="/dashboard/results" element={<ResultsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
