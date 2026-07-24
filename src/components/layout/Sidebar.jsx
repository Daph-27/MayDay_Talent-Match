import { NavLink } from 'react-router-dom';
import {
  LayoutGrid, FileSearch, FileText, UserCircle2, ShieldCheck, Target, BarChart3, Settings, X,
} from 'lucide-react';
import { NAV_ITEMS } from '@/constants/navigation';
import { cn } from '@/utils/cn';

const ICONS = {
  grid: LayoutGrid,
  'file-search': FileSearch,
  'file-text': FileText,
  user: UserCircle2,
  'shield-check': ShieldCheck,
  target: Target,
  'bar-chart': BarChart3,
  settings: Settings,
};

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-[var(--color-ink-950)]/30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[var(--color-border)] bg-white',
          'transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-quart)] lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Primary navigation"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <a href="/dashboard" className="flex items-center gap-2">
            <img src="/radix-mark.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-[15px] font-semibold text-[var(--color-ink-900)]">
              RADIX <span className="gradient-brand-text">Talent Match</span>
            </span>
          </a>
          <button className="p-1 text-[var(--color-ink-500)] lg:hidden" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <NavLink
                key={item.key}
                to={item.path}
                end={item.path === '/dashboard'}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
                      : 'text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)]'
                  )
                }
              >
                <Icon size={17} strokeWidth={2} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[var(--color-border)] p-4">
          <div className="rounded-[var(--radius-md)] bg-[var(--color-ink-50)] p-3 text-xs text-[var(--color-ink-500)]">
            <p className="font-medium text-[var(--color-ink-700)]">Hackathon build</p>
            <p className="mt-0.5">Five modules, one foundation.</p>
          </div>
        </div>
      </aside>
    </>
  );
}
