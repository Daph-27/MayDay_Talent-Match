import { cn } from '@/utils/cn';

function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Avatar({ name = 'Candidate', size = 36, className }) {
  return (
    <div
      className={cn(
        'gradient-brand flex items-center justify-center rounded-full font-display font-semibold text-white shrink-0',
        className
      )}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      aria-label={name}
    >
      {initials(name)}
    </div>
  );
}
