import { useState } from 'react';
import ResumeUpload from './components/ResumeUpload';
import { analyzeResume } from '@/services/resume.service';

export default function ResumeModule() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  async function handleAnalyze(file) {
    setSelectedFile(file);
    setIsAnalyzing(true);
    setResult(null);

    try {
      const analysisResult = await analyzeResume(file);
      setResult(analysisResult);
    } catch (error) {
      console.error('Resume analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[var(--color-ink-900)]">
          Resume Analysis
        </h2>

        <p className="mt-1 text-sm text-[var(--color-ink-500)]">
          Upload your resume to extract skills, education, projects, and experience.
        </p>
      </div>

      <ResumeUpload onAnalyze={handleAnalyze} />

      {isAnalyzing && (
        <p className="text-sm text-[var(--color-ink-500)]">
          Analyzing your resume...
        </p>
      )}

      {result && (
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6">
          <h3 className="text-lg font-semibold text-[var(--color-ink-900)]">
            Analysis Complete
          </h3>

          <p className="mt-2 text-sm text-[var(--color-ink-500)]">
            Resume ID: {result.resumeId}
          </p>
        </div>
      )}
    </div>
  );
}