/**
 * Merge conditional class names. Falsy values are dropped.
 * Usage: cn('base', isActive && 'active', variant === 'ghost' && 'ghost')
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
