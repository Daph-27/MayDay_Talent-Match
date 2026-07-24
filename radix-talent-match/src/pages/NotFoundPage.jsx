import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--color-bg)] px-6 text-center">
      <div className="gradient-brand flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)]">
        <Compass size={24} />
      </div>
      <p className="font-mono text-sm text-[var(--color-ink-500)]">404</p>
      <h1 className="font-display text-2xl font-semibold text-[var(--color-ink-900)]">Page not found</h1>
      <p className="max-w-sm text-sm text-[var(--color-ink-500)]">
        The page you're looking for doesn't exist or hasn't been built yet.
      </p>
      <Button as={Link} to="/dashboard" className="mt-2">
        Back to dashboard
      </Button>
    </div>
  );
}
