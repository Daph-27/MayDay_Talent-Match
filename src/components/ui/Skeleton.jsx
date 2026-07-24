import { cn } from '@/utils/cn';

export function Skeleton({ className }) {
  return <div className={cn('skeleton rounded-[var(--radius-sm)]', className)} />;
}

export function SkeletonCard({ className }) {
  return (
    <div className={cn('rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-5', className)}>
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="mt-4 h-7 w-1/2" />
      <Skeleton className="mt-3 h-2 w-full" />
    </div>
  );
}

export function SkeletonPage() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
      <SkeletonCard className="h-64" />
    </div>
  );
}
