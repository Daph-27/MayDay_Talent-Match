import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Reusable Chip/Tag input component for array values (soft skills, languages, achievements, etc.)
 */
export default function ChipInput({
  value = [],
  onChange,
  placeholder = 'Type and press Enter...',
  disabled = false,
  error,
  className
}) {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    if (value.includes(trimmed)) {
      setInputValue('');
      return;
    }
    onChange?.([...value, trimmed]);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAdd(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      handleRemove(value.length - 1);
    }
  };

  const handleRemove = (index) => {
    const next = [...value];
    next.splice(index, 1);
    onChange?.(next);
  };

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'flex min-h-[44px] w-full flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-2 transition-colors',
          'focus-within:border-[var(--color-primary-500)] focus-within:ring-2 focus-within:ring-[var(--color-primary-100)]',
          error && 'border-[var(--color-error-500)]',
          disabled && 'opacity-60 pointer-events-none'
        )}
      >
        {value.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-50)] px-2.5 py-1 text-xs font-medium text-[var(--color-primary-700)] border border-[var(--color-primary-100)] animate-in"
          >
            {item}
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="rounded-full p-0.5 hover:bg-[var(--color-primary-100)] text-[var(--color-primary-600)]"
              aria-label={`Remove ${item}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}

        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => handleAdd(inputValue)}
          placeholder={value.length === 0 ? placeholder : ''}
          disabled={disabled}
          className="flex-1 min-w-[120px] bg-transparent text-sm text-[var(--color-ink-900)] outline-none placeholder:text-[var(--color-ink-300)]"
        />

        {inputValue.trim() && (
          <button
            type="button"
            onClick={() => handleAdd(inputValue)}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-600)] px-2 py-0.5 text-xs font-medium text-white hover:bg-[var(--color-primary-700)]"
          >
            <Plus size={12} /> Add
          </button>
        )}
      </div>

      {error && <p className="mt-1 text-xs text-[var(--color-error-500)]">{error}</p>}
    </div>
  );
}
