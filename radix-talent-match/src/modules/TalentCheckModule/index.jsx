import { useEffect } from 'react';
import { Zap, User, Building2, ChevronDown, RefreshCw, Loader2 } from 'lucide-react';
import { COMPANIES } from './data/companyExpectations';
import { useTalentCheck } from './hooks/useTalentCheck';
import CompanySelector from './components/CompanySelector';
import ReadinessScore  from './components/ReadinessScore';
import GapBreakdown    from './components/GapBreakdown';

export default function TalentCheckModule() {
  const {
    profile,
    selectedCompany,
    setSelectedCompany,
    result,
    loading,
    running,
    error,
    loadProfile,
    runCheck,
  } = useTalentCheck();

  useEffect(() => { loadProfile(); }, [loadProfile]);

  return (
    <div className="mx-auto max-w-3xl space-y-8 pb-16">

      {/* ── Page Header ── */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-xs font-semibold text-[var(--color-primary-600)] border border-[var(--color-primary-100)]">
          <Zap size={12} className="fill-[var(--color-primary-500)]" />
          RADIX · Talent Check
        </div>
        <h1 className="font-display text-2xl font-bold text-[var(--color-ink-900)]">
          How industry-ready are you?
        </h1>
        <p className="text-sm text-[var(--color-ink-500)]">
          Select a company, hit <strong>Run Talent Check</strong>, and see your score against
          their 12-skillset bar — plus a gap breakdown.
        </p>
      </div>

      {/* ── Candidate Profile Strip ── */}
      {profile && (
        <div className="flex items-center gap-3 rounded-[var(--radius-lg)] bg-[var(--color-ink-50)] border border-[var(--color-border)] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary-100)]">
            <User size={16} className="text-[var(--color-primary-600)]" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[var(--color-ink-800)] truncate">{profile.name}</p>
            <p className="text-xs text-[var(--color-ink-400)] truncate">
              {profile.education} · Profile {profile.profile_completeness}% complete
            </p>
          </div>
          <span className="ml-auto text-xs text-[var(--color-ink-300)]">(mock)</span>
        </div>
      )}

      {/* ── Section 1: Select Company ── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary-500)] text-[10px] font-bold text-white">1</div>
          <h2 className="font-display text-base font-bold text-[var(--color-ink-800)]">
            Select Company
          </h2>
          <Building2 size={15} className="text-[var(--color-ink-300)]" />
        </div>
        <CompanySelector
          companies={COMPANIES}
          selected={selectedCompany}
          onChange={(c) => { setSelectedCompany(c); /* reset result on company change */ }}
        />
      </section>

      {/* ── Section 2: Run Check ── */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary-500)] text-[10px] font-bold text-white">2</div>
          <h2 className="font-display text-base font-bold text-[var(--color-ink-800)]">
            Run Talent Check
          </h2>
          <Zap size={15} className="text-[var(--color-ink-300)]" />
        </div>

        <button
          id="run-talent-check-btn"
          type="button"
          onClick={runCheck}
          disabled={!profile || running || loading}
          className="relative w-full overflow-hidden rounded-[var(--radius-lg)] bg-gradient-to-r from-[var(--color-primary-600)] via-violet-600 to-fuchsia-600 px-6 py-4 text-left text-white shadow-[var(--shadow-glow)] transition-all duration-200 hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
        >
          {/* shimmer */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold tracking-tight">
                {running ? 'Analysing your profile…' : `Check readiness for ${selectedCompany.name}`}
              </p>
              <p className="text-sm text-white/70 mt-0.5">
                Comparing your skills across all 12 RADIX skillsets against {selectedCompany.name}'s bar
              </p>
            </div>
            <div className="shrink-0">
              {running
                ? <Loader2 size={28} className="animate-spin text-white/80" />
                : <Zap size={28} className="text-white/90" />
              }
            </div>
          </div>
        </button>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
        )}
      </section>

      {/* ── Section 3: Results ── */}
      {result && (
        <section className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary-500)] text-[10px] font-bold text-white">3</div>
              <h2 className="font-display text-base font-bold text-[var(--color-ink-800)]">
                Your Results — {selectedCompany.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={runCheck}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-600)] transition hover:bg-[var(--color-ink-50)] disabled:opacity-50"
            >
              <RefreshCw size={12} className={running ? 'animate-spin' : ''} />
              Rerun
            </button>
          </div>

          {/* Overall readiness */}
          <ReadinessScore
            overallScore={result.overallScore}
            isReady={result.isReady}
            threshold={result.threshold}
            company={selectedCompany}
            metCount={result.metCount}
            gapCount={result.gapCount}
          />

          {/* 12-skillset gap breakdown */}
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <h3 className="font-display text-sm font-bold text-[var(--color-ink-800)] mb-4">
              Per-Skillset Gap Breakdown
              <span className="ml-2 text-[var(--color-ink-400)] font-normal text-xs">
                sorted by largest gap first
              </span>
            </h3>
            <GapBreakdown
              skillsetResults={result.skillsetResults}
              company={selectedCompany}
            />
          </div>

          {/* Footer note */}
          <p className="text-center text-[11px] text-[var(--color-ink-300)] leading-relaxed">
            Scores are computed from your saved profile data across all 12 RADIX skillsets.
            Switch company above and rerun to compare against a different bar.
          </p>
        </section>
      )}
    </div>
  );
}
