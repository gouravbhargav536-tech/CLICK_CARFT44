import React from 'react';
import { ArrowLeft, ArrowUpRight, ChevronRight, Phone } from 'lucide-react';
import { BOOKING_CONFIG, CustomBookingDetails } from '../config/bookingConfig';
import { PageRoute, SITE_ROUTES } from '../config/routes';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PageShellProps {
  currentRoute: PageRoute;
  kicker: string;
  headline: string;
  subtitle: string;
  onNavigate: (path: PageRoute) => void;
  onBookService?: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
  bookLabel?: string;
  bookServiceName?: string;
  whatsappMessage?: string;
  parentRoute?: PageRoute;
  heroExtra?: React.ReactNode;
  children: React.ReactNode;
}

export const PageShell: React.FC<PageShellProps> = ({
  currentRoute,
  kicker,
  headline,
  subtitle,
  onNavigate,
  onBookService,
  bookLabel = 'Book Now',
  bookServiceName,
  whatsappMessage,
  parentRoute,
  heroExtra,
  children,
}) => {
  const currentMeta = SITE_ROUTES[currentRoute];
  const parentMeta = parentRoute ? SITE_ROUTES[parentRoute] : null;
  const waText =
    whatsappMessage ||
    `Hi Amerjeet! Mujhe ClickCraft ki ${currentMeta.label} service ke baare mein jaankari chahiye.`;
  const waHref = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waText
  )}`;

  const handleLinkClick = (e: React.MouseEvent, path: PageRoute) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Shared Subpage Hero */}
      <section className="relative bg-gradient-to-b from-orange-50/70 via-white to-white border-b border-stone-200/80 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 mb-6"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-orange-600 transition-colors"
            >
              Home
            </a>
            {parentMeta && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                <a
                  href={parentMeta.path}
                  onClick={(e) => handleLinkClick(e, parentMeta.path)}
                  className="hover:text-orange-600 transition-colors"
                >
                  {parentMeta.label}
                </a>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-orange-600 font-bold">{currentMeta.label}</span>
          </nav>

          <div className="max-w-4xl space-y-5">
            <p className="text-xs sm:text-sm font-black uppercase tracking-widest text-orange-600">
              {kicker}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.12] text-balance">
              {headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl font-medium">
              {subtitle}
            </p>

            {/* Primary CTA Row (Book Now + WhatsApp +91 9376124893 + Call) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onBookService && (
                <button
                  type="button"
                  onClick={() => onBookService(bookServiceName)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-black hover:bg-orange-600 text-white text-sm font-black shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{bookLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-black shadow-sm transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span className="tabular-nums">WhatsApp +91 9376124893</span>
              </a>

              <a
                href="tel:+919376124893"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-orange-50 text-slate-900 border border-stone-300 text-sm font-bold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-orange-600" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {heroExtra && <div className="mt-10">{heroExtra}</div>}
        </div>
      </section>

      {/* Main Page Content */}
      <div>{children}</div>

      {/* Shared Bottom WhatsApp + Booking Strip */}
      <section className="border-t border-stone-200 bg-orange-50/70 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-orange-200/80 p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-sm">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-black uppercase tracking-widest text-orange-600">
                Seedha Baat Karein · Fast Response
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 leading-tight text-balance">
                Apne business ke liye sahi plan samajhna hai?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                WhatsApp par message bhejo ya direct call karo — Amerjeet Kumar khud aapke
                business ke liye simple aur clear growth plan batayenge.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-black shadow-sm transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span className="tabular-nums">WhatsApp: +91 9376124893</span>
              </a>

              {onBookService && (
                <button
                  type="button"
                  onClick={() => onBookService(bookServiceName)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-orange-600 hover:bg-black text-white text-sm font-black transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Fast Booking</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between flex-wrap gap-3 text-xs font-bold text-slate-500">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-orange-600 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Wapas Home Page par jaayein</span>
            </a>
            <span className="tabular-nums">
              Direct Support: +91 9376124893 · {BOOKING_CONFIG.MY_EMAIL}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
