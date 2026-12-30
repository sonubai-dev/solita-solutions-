import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AGENCY_CONTACT, NAV_LINKS } from '../data/agencyData';

export const AgencyNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[rgba(0,230,118,0.2)] bg-[#041812]/90 backdrop-blur-md'
          : 'border-[rgba(0,230,118,0.12)] bg-[#041812]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap text-base font-semibold tracking-tight text-[#F4F9F6] transition-colors hover:text-[#00E676] sm:text-lg"
        >
          Solita Solutions
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#8FB0A3] underline-offset-4 transition-colors hover:text-[#F4F9F6] hover:underline decoration-[#00E676]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) / menu toggle (mobile) */}
        <div className="flex shrink-0 items-center">
          <a
            href={AGENCY_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#00E676] px-4 py-2 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Start on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-agency-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(0,230,118,0.2)] bg-[#07221B] text-[#F4F9F6] transition-colors hover:bg-[#0B2E24] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <nav
          id="mobile-agency-menu"
          aria-label="Mobile navigation"
          className="border-t border-[rgba(0,230,118,0.2)] bg-[#041812] px-4 pb-5 pt-3 md:hidden animate-soft-in"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#F4F9F6] transition-colors hover:bg-[#07221B]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={AGENCY_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#00E676] px-4 py-3 text-sm font-semibold text-[#041812] transition-colors hover:bg-[#10B981]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Start on WhatsApp</span>
          </a>
        </nav>
      )}
    </header>
  );
};
