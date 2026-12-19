import React, { useState } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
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
    { label: t.nav.contact, route: '/contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fffdf9]/92 backdrop-blur-md border-b border-orange-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-18 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center shrink-0 whitespace-nowrap"
        >
          <Logo size="md" showTagline={false} />
        </a>

        {/* Zone 2: Clean 5 Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(e, link.route)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-slate-950 border-orange-500 font-bold'
                    : 'border-transparent hover:text-orange-600'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language selector + Clean Rounded CTA matching mockup */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageDropdown
            currentLang={currentLang}
            onSelectLanguage={onSelectLanguage}
          />

          <a
            href="/booking"
            onClick={(e) => {
              if (onOpenBooking) {
                e.preventDefault();
                onOpenBooking();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-orange-50 border border-orange-200 hover:border-orange-400 rounded-full shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowRight className="w-3.5 h-3.5 text-orange-600" />
          </a>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-orange-600 hover:bg-orange-50 focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-orange-100 bg-white px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-1.5 text-sm font-semibold">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  className={`px-3 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-orange-50 text-orange-600 font-bold'
                      : 'text-slate-700 hover:bg-orange-50/60 hover:text-orange-600'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/founder"
              onClick={(e) => handleLinkClick(e, '/founder')}
              className={`px-3 py-2.5 rounded-xl transition-colors ${
                currentRoute === '/founder'
                  ? 'bg-orange-50 text-orange-600 font-bold'
                  : 'text-slate-700 hover:bg-orange-50/60 hover:text-orange-600'
              }`}
            >
              {t.nav.founder}
            </a>
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
            <a
              href="tel:+919376124893"
              className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-slate-900 bg-orange-50 rounded-full hover:bg-orange-100 transition-colors"
            >
              <Phone className="w-4 h-4 text-orange-600" />
              <span className="tabular-nums">Call +91 9376124893</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDeployGuide();
              }}
              className="text-center text-xs text-slate-500 hover:text-orange-600 py-1"
            >
              Netlify Hosting &amp; Deployment Guide
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
