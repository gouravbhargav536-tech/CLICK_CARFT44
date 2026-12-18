import React, { useState } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { LanguageCode, TranslationSchema } from '../types';
import { PageRoute } from '../config/routes';
import { LanguageDropdown } from './LanguageDropdown';
import { Logo } from './Logo';

interface NavbarProps {
  t: TranslationSchema;
  currentLang: LanguageCode;
  currentRoute: PageRoute;
  onNavigate: (path: PageRoute) => void;
  onSelectLanguage: (lang: LanguageCode) => void;
  onOpenDeployGuide: () => void;
  onOpenBooking?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  t,
  currentLang,
  currentRoute,
  onNavigate,
  onSelectLanguage,
  onOpenDeployGuide,
  onOpenBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: t.nav.services, route: '/services' },
    { label: t.nav.difference, route: '/why-us' },
    { label: t.nav.about, route: '/about' },
    { label: t.nav.reviews, route: '/reviews' },
    { label: t.nav.founder, route: '/founder' },
    { label: t.nav.contact, route: '/contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center group shrink-0"
        >
          <Logo size="md" showTagline={false} />
        </a>

        {/* Zone 2: Clean nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(e, link.route)}
                className={`transition-colors duration-150 py-1 ${
                  isActive
                    ? 'text-orange-600 font-black'
                    : 'hover:text-orange-600'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions + Language selector */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          <LanguageDropdown
            currentLang={currentLang}
            onSelectLanguage={onSelectLanguage}
          />

          <a
            href="tel:+919376124893"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-black bg-stone-50 border border-stone-300 rounded-full hover:bg-stone-100 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-orange-600" />
            <span className="tabular-nums">+91 9376124893</span>
          </a>

          {/* Black Pill CTA button opening /booking directly */}
          <a
            href="/booking"
            onClick={(e) => {
              if (onOpenBooking) {
                e.preventDefault();
                onOpenBooking();
              }
            }}
            className="inline-flex items-center gap-1 px-2.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-black text-white bg-black hover:bg-orange-600 rounded-full shadow-md transition-colors whitespace-nowrap"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-400" />
          </a>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-700 hover:text-black hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-black"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  className={`px-3 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-orange-50 text-orange-600 font-black'
                      : 'text-slate-700 hover:bg-stone-100 hover:text-black'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
            {onOpenBooking && (
              <a
                href="/booking"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="flex items-center justify-center gap-2 py-3 px-4 text-xs font-black text-white bg-orange-600 hover:bg-black rounded-full shadow-md transition-colors"
              >
                <span>Open Fast Booking (/booking)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}

            <a
              href="tel:+919376124893"
              className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-slate-800 bg-stone-100 rounded-full"
            >
              <Phone className="w-4 h-4 text-orange-600" />
              <span>Call +91 9376124893</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDeployGuide();
              }}
              className="text-center text-xs text-slate-500 hover:text-black py-1"
            >
              Netlify Hosting & Deployment Guide
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
