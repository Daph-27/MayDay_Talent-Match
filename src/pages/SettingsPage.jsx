import { useState } from 'react';
import { Bell, Lock, User, Palette } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/utils/cn';

const TABS = [
  { key: 'profile', label: 'Account', icon: User },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'security', label: 'Security', icon: Lock },
  { key: 'appearance', label: 'Appearance', icon: Palette },
];

function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-11 rounded-full transition-colors',
        checked ? 'bg-[var(--color-primary-500)]' : 'bg-[var(--color-ink-100)]'
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
          checked ? 'translate-x-5' : 'translate-x-0.5'
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState('profile');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [matchAlerts, setMatchAlerts] = useState(true);
  const { user } = useAuth();

  return (
    <div className="animate-in space-y-6">
      <SectionHeader eyebrow="Settings" title="Settings" description="Manage your account and preferences." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <nav className="lg:col-span-1">
          <Card className="space-y-1 p-2">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-sm font-medium transition-colors',
                  tab === key
                    ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
                    : 'text-[var(--color-ink-700)] hover:bg-[var(--color-ink-50)]'
                )}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </Card>
        </nav>

        <div className="lg:col-span-3">
          {tab === 'profile' && (
            <Card className="p-6">
              <h3 className="mb-5 font-display text-base font-semibold text-[var(--color-ink-900)]">Account</h3>
              <div className="flex items-center gap-4">
                <Avatar name={user?.name || 'Candidate'} size={56} />
                <div>
                  <Button variant="secondary" size="sm">Change photo</Button>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[var(--color-ink-700)]">Full name</label>
                  <input
                    defaultValue={user?.name || ''}
                    className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 text-sm outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[var(--color-ink-700)]">Email</label>
                  <input
                    defaultValue={user?.email || ''}
                    className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 text-sm outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                  />
                </div>
              </div>
              <Button className="mt-6" size="sm">Save changes</Button>
            </Card>
          )}

          {tab === 'notifications' && (
            <Card className="divide-y divide-[var(--color-border)] p-6">
              <div className="flex items-center justify-between pb-4">
                <div>
                  <p className="text-sm font-medium text-[var(--color-ink-900)]">Email alerts</p>
                  <p className="text-xs text-[var(--color-ink-500)]">Get notified when an analysis finishes.</p>
                </div>
                <Toggle checked={emailAlerts} onChange={setEmailAlerts} />
              </div>
              <div className="flex items-center justify-between pt-4">
                <div>
                  <p className="text-sm font-medium text-[var(--color-ink-900)]">Match score alerts</p>
                  <p className="text-xs text-[var(--color-ink-500)]">Get notified when a new match score is ready.</p>
                </div>
                <Toggle checked={matchAlerts} onChange={setMatchAlerts} />
              </div>
            </Card>
          )}

          {tab === 'security' && (
            <Card className="p-6">
              <h3 className="mb-4 font-display text-base font-semibold text-[var(--color-ink-900)]">Security</h3>
              <p className="mb-4 text-sm text-[var(--color-ink-500)]">Update your password to keep your account secure.</p>
              <Button variant="secondary" size="sm">Change password</Button>
            </Card>
          )}

          {tab === 'appearance' && (
            <Card className="p-6">
              <h3 className="mb-4 font-display text-base font-semibold text-[var(--color-ink-900)]">Appearance</h3>
              <p className="text-sm text-[var(--color-ink-500)]">Theme customization is not available yet.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
