import { Save, Download, RefreshCw, CheckCircle2, Sparkles } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import CircularScore from '@/components/ui/CircularScore';
import ProgressBar from '@/components/ui/ProgressBar';

export default function CompletenessHeader({
  completenessInfo,
  isSaving,
  isDirty,
  onSave,
  onExportJson
}) {
  const { percentage = 0, completedCount = 0, totalSections = 14 } = completenessInfo || {};

  return (
    <Card className="p-6 gradient-brand-subtle border-[var(--color-primary-100)] bg-gradient-to-br from-white via-[var(--color-primary-50)]/30 to-white">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left Gauge & Details */}
        <div className="flex items-center gap-5">
          <CircularScore
            value={percentage}
            size={110}
            strokeWidth={10}
            sublabel="Complete"
          />

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-50)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-primary-700)] border border-[var(--color-primary-100)]">
              <Sparkles size={12} /> Live Completeness Engine
            </div>

            <h2 className="font-display text-xl font-bold text-[var(--color-ink-900)] sm:text-2xl">
              Profile Completeness: {percentage}%
            </h2>

            <p className="text-xs text-[var(--color-ink-500)]">
              {completedCount} of {totalSections} sections completed. Fill out all sections to maximize your match score.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs">
              {isSaving ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-primary-600)]">
                  <RefreshCw size={13} className="animate-spin" /> Auto-saving to Supabase…
                </span>
              ) : isDirty ? (
                <span className="font-medium text-[var(--color-warning-500)]">
                  Unsaved changes detected
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
                  <CheckCircle2 size={13} /> All changes saved to Supabase
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Actions & Progress Bar */}
        <div className="flex flex-col gap-4 lg:w-80">
          <ProgressBar
            value={percentage}
            label="Overall Progress"
            showValue={true}
          />

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="primary"
              size="md"
              icon={Save}
              onClick={onSave}
              disabled={isSaving}
              className="flex-1"
            >
              {isSaving ? 'Saving…' : 'Save Profile'}
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="md"
              icon={Download}
              onClick={onExportJson}
              title="Export JSON payload"
            >
              JSON
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
