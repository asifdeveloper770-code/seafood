export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="currentColor" className="text-sidebar-accent" />
      <path d="M12 38c6-6 12-6 18 0s12 6 18 0" stroke="var(--sidebar-primary)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M12 26c6-6 12-6 18 0s12 6 18 0" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
