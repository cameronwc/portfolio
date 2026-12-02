const links = [
  { label: "GitHub", href: "https://github.com/cameronwc" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/cameronwc" },
  { label: "Photography", href: "https://cameroncooperphotography.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-line py-8 print:hidden">
      <div className="section-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-sm text-muted">
          Cameron Cooper, {new Date().getFullYear()}
        </span>
        <div className="-mx-3 flex flex-wrap items-center">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center px-3 text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
