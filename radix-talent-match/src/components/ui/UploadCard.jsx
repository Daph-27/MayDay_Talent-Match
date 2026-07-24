import { UploadCloud } from 'lucide-react';
import Card from './Card';
import { cn } from '@/utils/cn';

/**
 * Presentational drag-and-drop upload target. Wire `onFiles` up to a
 * module's own service call — this component holds no upload logic itself.
 */
export default function UploadCard({
  title = 'Drop your file here',
  description = 'PDF or DOCX, up to 10MB',
  accept = '.pdf,.docx',
  onFiles,
  className,
}) {
  return (
    <Card
      className={cn(
        'flex flex-col items-center justify-center gap-3 border-dashed p-10 text-center',
        'transition-colors duration-[var(--duration-base)] hover:border-[var(--color-primary-300)] hover:bg-[var(--color-primary-50)]/40',
        className
      )}
    >
      <div className="rounded-full bg-[var(--color-primary-50)] p-3 text-[var(--color-primary-600)]">
        <UploadCloud size={22} strokeWidth={2} />
      </div>
      <div>
        <p className="font-medium text-[var(--color-ink-900)]">{title}</p>
        <p className="mt-1 text-sm text-[var(--color-ink-500)]">{description}</p>
      </div>
      <label className="mt-1 cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-ink-700)] shadow-[var(--shadow-xs)] hover:border-[var(--color-ink-200)]">
        Browse files
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => onFiles?.(e.target.files)}
        />
      </label>
    </Card>
  );
}
