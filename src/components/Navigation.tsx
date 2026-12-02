import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Consulting", href: "/#consulting" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route or anchor changes
  useEffect(() => setMobileOpen(false), [pathname, hash]);

  return (
    <nav
      aria-label="Main"
      className={`sticky top-0 z-50 w-full border-b bg-page/90 backdrop-blur transition-colors print:hidden ${
        scrolled || mobileOpen ? "border-line" : "border-transparent"
      }`}
    >
      <div className="section-container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center font-serif text-lg font-semibold text-ink"
        >
          Cameron Cooper
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`inline-flex min-h-[44px] items-center text-sm transition-colors hover:text-ink ${
                  pathname === link.href ? "text-ink" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            ) : (
              <path d="M3 6.5h16M3 11h16M3 15.5h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <ul id="mobile-menu" className="section-container border-t border-line pb-3 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-line last:border-b-0">
              <Link
                to={link.href}
                className="flex min-h-[48px] items-center text-base text-ink"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
