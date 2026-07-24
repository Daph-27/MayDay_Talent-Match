import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function validate() {
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address';
    if (password.length < 6) next.password = 'Password must be at least 6 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      login(email);
      setSubmitting(false);
      navigate('/dashboard');
    }, 600);
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left — brand panel */}
      <div className="relative hidden overflow-hidden bg-[var(--color-ink-950)] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              'radial-gradient(60% 50% at 15% 15%, rgba(99,91,255,0.55) 0%, transparent 60%), radial-gradient(50% 45% at 85% 80%, rgba(255,93,122,0.45) 0%, transparent 60%), #0d0e14',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        <div className="relative z-10 flex items-center gap-2">
          <img src="/radix-mark.svg" alt="" className="h-9 w-9" />
          <span className="font-display text-lg font-semibold text-white">RADIX Talent Match</span>
        </div>

        <div className="relative z-10 max-w-md animate-in">
          <div className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
            <Sparkles size={12} /> Built on the RADIX 12-skillset framework
          </div>
          <h1 className="font-display text-[40px] font-semibold leading-[1.08] text-white">
            Discover Your True Career Match
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-white/60">
            Upload a role and your resume, build a full profile, and see exactly where you
            stand against the job you actually want — with a real gap list, not just a score.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-white/40">
          <span>JD Analysis</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>Resume Parsing</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>Skill Match</span>
        </div>
      </div>

      {/* Right — login form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm animate-in">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <img src="/radix-mark.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-base font-semibold text-[var(--color-ink-900)]">RADIX Talent Match</span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink-900)]">Welcome back</h2>
          <p className="mt-1.5 text-sm text-[var(--color-ink-500)]">Log in to see how you match.</p>

          <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--color-ink-700)]">
                Email
              </label>
              <div className="relative">
                <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.edu"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none transition-colors placeholder:text-[var(--color-ink-300)] focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                />
              </div>
              {errors.email && <p id="email-error" className="mt-1 text-xs text-[var(--color-error-500)]">{errors.email}</p>}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-[var(--color-ink-700)]">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-[var(--color-primary-600)] hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                  className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-10 text-sm text-[var(--color-ink-900)] outline-none transition-colors placeholder:text-[var(--color-ink-300)] focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)] hover:text-[var(--color-ink-500)]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p id="password-error" className="mt-1 text-xs text-[var(--color-error-500)]">{errors.password}</p>}
            </div>

            <label className="flex items-center gap-2 text-sm text-[var(--color-ink-700)]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-primary-600)] focus:ring-[var(--color-primary-300)]"
              />
              Remember me
            </label>

            <Button type="submit" fullWidth size="lg" icon={ArrowRight} iconPosition="right" disabled={submitting}>
              {submitting ? 'Logging in…' : 'Log in'}
            </Button>

            <div className="relative py-1 text-center">
              <span className="relative z-10 bg-white px-3 text-xs text-[var(--color-ink-500)]">or</span>
              <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[var(--color-border)]" />
            </div>

            <Button type="button" variant="secondary" fullWidth size="lg">
              <svg width="16" height="16" viewBox="0 0 18 18" className="mr-2">
                <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.87 2.7-6.62Z" />
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.85.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.98v2.33A9 9 0 0 0 9 18Z" />
                <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.16.28-1.7V4.97H.98A9 9 0 0 0 0 9c0 1.45.35 2.83.98 4.03l2.97-2.33Z" />
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .98 4.97L3.95 7.3C4.66 5.17 6.65 3.58 9 3.58Z" />
              </svg>
              Continue with Google
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-[var(--color-ink-500)]">
            New here?{' '}
            <a href="#" className="font-medium text-[var(--color-primary-600)] hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
