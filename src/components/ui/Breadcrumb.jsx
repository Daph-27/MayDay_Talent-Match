import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-[var(--color-ink-500)]">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-1.5">
            {item.path && !isLast ? (
              <Link to={item.path} className="hover:text-[var(--color-ink-900)]">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? 'font-medium text-[var(--color-ink-900)]' : ''}>{item.label}</span>
            )}
            {!isLast && <ChevronRight size={14} className="text-[var(--color-ink-300)]" />}
          </span>
        );
      })}
    </nav>
  );
}
