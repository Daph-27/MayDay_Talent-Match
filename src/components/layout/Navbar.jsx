import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown, LogOut, Settings, User } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/utils/cn';

export default function Navbar({ onMenuClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[var(--color-border)] bg-white/80 px-4 backdrop-blur-md sm:px-6">
      <button
        className="rounded-[var(--radius-sm)] p-2 text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)] lg:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="hidden flex-1 max-w-md items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-ink-50)]/60 px-3 py-2 sm:flex">
        <Search size={16} className="text-[var(--color-ink-500)]" />
        <input
          type="search"
          placeholder="Search resumes, JDs, companies…"
          className="w-full bg-transparent text-sm text-[var(--color-ink-900)] placeholder:text-[var(--color-ink-500)] focus:outline-none"
          aria-label="Search"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          className="relative rounded-full p-2 text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)]"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent-500)]" />
        </button>

        <div className="relative">
          <button
            className="flex items-center gap-2 rounded-[var(--radius-md)] p-1.5 hover:bg-[var(--color-ink-50)]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <Avatar name={user?.name || 'Candidate'} size={32} />
            <ChevronDown size={15} className={cn('text-[var(--color-ink-500)] transition-transform', menuOpen && 'rotate-180')} />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-12 w-52 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-1.5 shadow-[var(--shadow-lg)] animate-in"
            >
              <div className="px-3 py-2">
                <p className="text-sm font-medium text-[var(--color-ink-900)]">{user?.name || 'Candidate'}</p>
                <p className="truncate text-xs text-[var(--color-ink-500)]">{user?.email}</p>
              </div>
              <button
                role="menuitem"
                onClick={() => { setMenuOpen(false); navigate('/dashboard/profile'); }}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)]"
              >
                <User size={15} /> Profile
              </button>
              <button
                role="menuitem"
                onClick={() => { setMenuOpen(false); navigate('/settings'); }}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)]"
              >
                <Settings size={15} /> Settings
              </button>
              <button
                role="menuitem"
                onClick={() => { setMenuOpen(false); logout(); navigate('/login'); }}
                className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-error-500)] hover:bg-[var(--color-error-100)]"
              >
                <LogOut size={15} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
