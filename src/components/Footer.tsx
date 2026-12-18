import React from 'react';
import { Phone, MapPin, Instagram, Facebook, Rocket, Mail } from 'lucide-react';
import { TranslationSchema } from '../types';
import { BOOKING_CONFIG } from '../config/bookingConfig';
import { PageRoute, QUICK_LINK_ROUTES, SERVICE_PAGE_ROUTES, SITE_ROUTES } from '../config/routes';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  t: TranslationSchema;
  currentRoute: PageRoute;
  onNavigate: (path: PageRoute) => void;
  onOpenDeployGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  currentRoute,
  onNavigate,
  onOpenDeployGuide,
}) => {
  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  const quickLinkLabels: Record<string, string> = {
    '/services': 'Services',
    '/why-us': 'Why Us',
    '/about': 'About',
    '/reviews': 'Reviews',
    '/founder': 'Founder',
    '/contact': 'Contact',
  };

  const waHref = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Amerjeet! Mujhe ClickCraft digital marketing services ke baare mein jaankari chahiye.'
  )}`;

  return (
    <footer className="border-t border-stone-200 bg-white text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Mission Statement */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-block"
            >
              <Logo size="md" showTagline={true} />
            </a>
            <p className="text-slate-600 text-sm leading-relaxed max-w-sm font-medium">
              {t.footer.description}
            </p>
            <p className="text-xs text-slate-500 font-medium">
              {t.footer.servingNote}
            </p>

            {/* Social Links & Direct WhatsApp */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white transition-colors text-xs font-black shadow-sm whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span className="tabular-nums">+91 9376124893</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61584517962364"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ClickCraft Facebook Page"
                className="w-9 h-9 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-slate-700 hover:text-black hover:border-black transition-colors shadow-sm"
              >
                <Facebook className="w-4 h-4 text-blue-600" />
              </a>

              <a
                href="https://www.instagram.com/alwaysclickcraft/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ClickCraft Instagram Profile"
                className="w-9 h-9 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-slate-700 hover:text-black hover:border-black transition-colors shadow-sm"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
              </a>

              <button
                type="button"
                onClick={onOpenDeployGuide}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-stone-100 border border-stone-200 text-slate-700 hover:text-black hover:border-stone-400 transition-colors cursor-pointer text-xs font-semibold"
              >
                <Rocket className="w-3.5 h-3.5 text-orange-600" />
                <span>Netlify Deploy Guide</span>
              </button>
            </div>
          </div>

          {/* Quick Links (All 6 Dedicated Pages) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black text-black uppercase tracking-wider">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 font-medium">
              {QUICK_LINK_ROUTES.map((route) => {
                const isActive = currentRoute === route;
                return (
                  <li key={route}>
                    <a
                      href={route}
                      onClick={(e) => handleLinkClick(e, route)}
                      className={`transition-colors ${
                        isActive
                          ? 'text-orange-600 font-bold'
                          : 'hover:text-orange-600'
                      }`}
                    >
                      {quickLinkLabels[route] || SITE_ROUTES[route].label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services (All 5 Dedicated Service Pages) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black text-black uppercase tracking-wider">
              {t.footer.servicesTitle}
            </h4>
            <ul className="space-y-2.5 font-medium">
              {SERVICE_PAGE_ROUTES.map((route) => {
                const isActive = currentRoute === route;
                return (
                  <li key={route}>
                    <a
                      href={route}
                      onClick={(e) => handleLinkClick(e, route)}
                      className={`transition-colors ${
                        isActive
                          ? 'text-orange-600 font-bold'
                          : 'hover:text-orange-600'
                      }`}
                    >
                      {SITE_ROUTES[route].label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-black uppercase tracking-wider">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-slate-800 font-medium">{t.footer.location}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-orange-600 shrink-0" />
                <a href="tel:+919376124893" className="text-black font-bold hover:text-orange-600 tabular-nums">
                  {t.footer.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-600 shrink-0" />
                <a
                  href={`mailto:${BOOKING_CONFIG.MY_EMAIL}`}
                  className="text-black font-bold hover:text-orange-600 break-all"
                >
                  {BOOKING_CONFIG.MY_EMAIL}
                </a>
              </div>

              <p className="text-xs text-slate-500 font-medium pt-1">
                Founder: Amerjeet Kumar · Performance Marketing Strategist
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} ClickCraft Digital Agency. {t.footer.rights}
          </div>
          <div className="flex items-center gap-4">
            <span>Jhunjhunu, Rajasthan, India</span>
            <span>·</span>
            <span>{t.footer.netlifyBadge}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
