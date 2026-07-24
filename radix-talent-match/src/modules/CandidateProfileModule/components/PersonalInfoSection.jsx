import { User, Mail, Phone, MapPin } from 'lucide-react';

export default function PersonalInfoSection({ register, errors }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Full Name */}
      <div>
        <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          Full Name <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <User size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="name"
            type="text"
            placeholder="e.g. Alex Morgan"
            {...register('name')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
        {errors.name && <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          Email Address <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="email"
            type="email"
            placeholder="alex@example.edu"
            {...register('email')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
        {errors.email && <p className="mt-1 text-xs text-[var(--color-error-500)]">{errors.email.message}</p>}
      </div>

      {/* Phone Number */}
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          Phone Number
        </label>
        <div className="relative">
          <Phone size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            {...register('phone')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className="mb-1.5 block text-xs font-semibold text-[var(--color-ink-700)]">
          Location / City
        </label>
        <div className="relative">
          <MapPin size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)]" />
          <input
            id="location"
            type="text"
            placeholder="San Francisco, CA"
            {...register('location')}
            className="h-10 w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white pl-9 pr-3 text-sm text-[var(--color-ink-900)] outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]"
          />
        </div>
      </div>
    </div>
  );
}
