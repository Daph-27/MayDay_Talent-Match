export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] px-6 py-5 text-center text-xs text-[var(--color-ink-500)]">
      RADIX Talent Match &middot; built for the Karunya Hackathon &middot; {new Date().getFullYear()}
    </footer>
  );
}
