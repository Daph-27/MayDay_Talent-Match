import { useState } from 'react';
import UploadCard from '@/components/ui/UploadCard';

export default function ResumeUpload({ onAnalyze }) {
  const [selectedFile, setSelectedFile] = useState(null);

  function handleFiles(files) {
    const file = files?.[0];

    if (!file) return;

    setSelectedFile(file);
  }

  function handleAnalyze() {
    if (!selectedFile) return;

    onAnalyze?.(selectedFile);
  }

  return (
    <div className="space-y-4">
      <UploadCard
        title="Upload your resume"
        description="PDF or DOCX, up to 10MB"
        accept=".pdf,.docx"
        onFiles={handleFiles}
      />

      {selectedFile && (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4">
          <p className="text-sm text-[var(--color-ink-500)]">
            Selected file
          </p>

          <p className="mt-1 font-medium text-[var(--color-ink-900)]">
            {selectedFile.name}
          </p>

          <button
            type="button"
            onClick={handleAnalyze}
            className="mt-4 rounded-[var(--radius-md)] bg-[var(--color-primary-600)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-primary-700)]"
          >
            Analyze Resume
          </button>
        </div>
      )}
    </div>
  );
}