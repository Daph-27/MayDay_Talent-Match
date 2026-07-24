import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, User } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const { login, signUp } = useAuth();
  const navigate = useNavigate();

  function validate() {
    const next = {};
    if (isSignUp && !name.trim()) next.name = 'Full name is required';
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address';
    if (password.length < 6) next.password = 'Password must be at least 6 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    setSuccessMsg('');

    try {
      if (isSignUp) {
        await signUp(name, email, password);
        setSuccessMsg('Account created successfully! Redirecting…');
        setTimeout(() => {
          setSubmitting(false);
          navigate('/dashboard');
        }, 800);
      } else {
        await login(email, password);
        setSubmitting(false);
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Auth Error:', err);
      setErrors({ general: err.message || (isSignUp ? 'Sign up failed' : 'Log in failed') });
      setSubmitting(false);
    }
  }

  const toggleMode = () => {
    setIsSignUp((prev) => !prev);
    setErrors({});
    setSuccessMsg('');
  };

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

      {/* Right — login / sign up form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm animate-in">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <img src="/radix-mark.svg" alt="" className="h-8 w-8" />
            <span className="font-display text-base font-semibold text-[var(--color-ink-900)]">RADIX Talent Match</span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink-900)]">
            {isSignUp ? 'Create an Account' : 'Welcome back'}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--color-ink-500)]">
            {isSignUp ? 'Sign up to discover how you match.' : 'Log in to see how you match.'}
          </p>

          {errors.general && (
            <div className="mt-4 rounded-[var(--radius-md)] border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {errors.general}
            </div>
          )}

          {successMsg && (
            <div className="mt-4 rounded-[var(--radius-md)] border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-700">
              {successMsg}
            </div>
          )}

          <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
            {isSignUp && (
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--color-ink-700)]">
                  Full Name
                </label>
                <div className="relative">
                  <User size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none transition-colors placeholder:text-[var(--color-ink-300)] focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
                  />
                </div>
                {errors.name && <p id="name-error" className="mt-1 text-xs text-[var(--color-error-500)]">{errors.name}</p>}
              </div>
            )}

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
                {!isSignUp && (
                  <a href="#" className="text-xs font-medium text-[var(--color-primary-600)] hover:underline">
                    Forgot password?
                  </a>
                )}
              </div>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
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

            {!isSignUp && (
              <label className="flex items-center gap-2 text-sm text-[var(--color-ink-700)]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-primary-600)] focus:ring-[var(--color-primary-300)]"
                />
                Remember me
              </label>
            )}

            <Button type="submit" fullWidth size="lg" icon={ArrowRight} iconPosition="right" disabled={submitting}>
              {submitting
                ? isSignUp
                  ? 'Creating account…'
                  : 'Logging in…'
                : isSignUp
                ? 'Create Account'
                : 'Log in'}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-[var(--color-ink-500)]">
            {isSignUp ? 'Already have an account? ' : 'New here? '}
            <button
              type="button"
              onClick={toggleMode}
              className="font-medium text-[var(--color-primary-600)] hover:underline"
            >
              {isSignUp ? 'Log in' : 'Create an account'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
