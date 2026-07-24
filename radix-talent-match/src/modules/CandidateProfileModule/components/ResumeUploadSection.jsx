import { useState } from 'react';
import { FileText, CheckCircle, UploadCloud, Trash2, Loader2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function ResumeUploadSection({ cvFile, onUploadResume, onRemoveResume }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    setUploading(true);
    try {
      await onUploadResume?.(file);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    setUploading(true);
    try {
      await onUploadResume?.(file);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {cvFile ? (
        <div className="flex items-center justify-between rounded-[var(--radius-md)] border border-emerald-200 bg-emerald-50/60 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-emerald-100 p-2.5 text-emerald-700">
              <FileText size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-950 truncate max-w-xs sm:max-w-md">
                {cvFile}
              </p>
              <p className="text-xs text-emerald-700 flex items-center gap-1 mt-0.5">
                <CheckCircle size={12} /> Resume active in profile
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge tone="success" className="hidden sm:inline-flex">
              Uploaded
            </Badge>
            <Button
              type="button"
              variant="danger"
              size="sm"
              icon={Trash2}
              onClick={onRemoveResume}
            >
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-3 rounded-[var(--radius-lg)] border-2 border-dashed p-8 text-center transition-colors ${
            dragOver ? 'border-[var(--color-primary-500)] bg-[var(--color-primary-50)]' : 'border-[var(--color-border)] bg-white'
          }`}
        >
          <div className="rounded-full bg-[var(--color-primary-50)] p-3 text-[var(--color-primary-600)]">
            {uploading ? <Loader2 size={24} className="animate-spin" /> : <UploadCloud size={24} />}
          </div>
          <div>
            <p className="font-semibold text-sm text-[var(--color-ink-900)]">
              {uploading ? 'Uploading resume to Supabase...' : 'Upload your Resume / CV'}
            </p>
            <p className="mt-1 text-xs text-[var(--color-ink-500)]">
              PDF or DOCX format, up to 10MB
            </p>
          </div>

          <label className="cursor-pointer">
            <input
              type="file"
              accept=".pdf,.docx,.doc"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
            <span className="inline-flex items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--color-ink-700)] shadow-[var(--shadow-xs)] hover:border-[var(--color-ink-200)]">
              Browse File
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
