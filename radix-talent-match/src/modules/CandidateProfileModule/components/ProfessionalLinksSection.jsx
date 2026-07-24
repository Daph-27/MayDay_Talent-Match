import { Code2, Share2, Globe } from 'lucide-react';

export default function ProfessionalLinksSection({ register }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {/* Github */}
      <div>
        <label htmlFor="links_github" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          GitHub Profile URL
        </label>
        <div className="relative">
          <Code2 size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="links_github"
            type="url"
            placeholder="https://github.com/username"
            {...register('links.github')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>

      {/* LinkedIn */}
      <div>
        <label htmlFor="links_linkedin" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          LinkedIn Profile URL
        </label>
        <div className="relative">
          <Share2 size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="links_linkedin"
            type="url"
            placeholder="https://linkedin.com/in/username"
            {...register('links.linkedin')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>

      {/* Portfolio */}
      <div>
        <label htmlFor="links_portfolio" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          Portfolio Website
        </label>
        <div className="relative">
          <Globe size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="links_portfolio"
            type="url"
            placeholder="https://myportfolio.dev"
            {...register('links.portfolio')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>
    </div>
  );
}

