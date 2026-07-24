import { cn } from '@/utils/cn';

const VARIANTS = {
  primary:
    'text-white gradient-brand shadow-[var(--shadow-glow)] hover:brightness-[1.05] active:brightness-95',
  secondary:
    'bg-white text-[var(--color-ink-900)] border border-[var(--color-border)] shadow-[var(--shadow-xs)] hover:border-[var(--color-ink-200)] hover:shadow-[var(--shadow-sm)]',
  ghost:
    'bg-transparent text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)]',
  danger:
    'bg-[var(--color-error-100)] text-[var(--color-error-500)] hover:brightness-95',
};

const SIZES = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
};

/**
 * Shared Button. All modules should use this instead of raw <button> tags
 * to keep interaction states and motion consistent app-wide.
 */
export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  className,
  children,
  disabled,
  ...props
}) {
  return (
    <Tag
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center rounded-[var(--radius-md)] font-medium',
        'transition-all duration-[var(--duration-base)] ease-[var(--ease-out-quart)]',
        'disabled:opacity-50 disabled:pointer-events-none select-none',
        fullWidth && 'w-full',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={16} strokeWidth={2.25} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={16} strokeWidth={2.25} />}
    </Tag>
  );
}
