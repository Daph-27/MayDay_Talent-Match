import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '@/utils/cn';

export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-lg)] backdrop-blur-md animate-in',
        isSuccess
          ? 'border-emerald-200 bg-emerald-50/95 text-emerald-900'
          : 'border-red-200 bg-red-50/95 text-red-900'
      )}
      role="alert"
    >
      {isSuccess ? (
        <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
      ) : (
        <AlertCircle size={20} className="text-red-600 shrink-0" />
      )}

      <div className="text-sm font-medium pr-2">{message}</div>

      <button
        type="button"
        onClick={onClose}
        className="rounded-full p-1 hover:bg-black/5 text-slate-500 transition-colors"
        aria-label="Close notification"
      >
        <X size={14} />
      </button>
    </div>
  );
}
