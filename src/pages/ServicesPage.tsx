import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TranslationSchema } from '../types';
import { CurrencyCode, CustomBookingDetails, BOOKABLE_SERVICES } from '../config/bookingConfig';
import { PageRoute, SERVICE_PAGE_ROUTES, SITE_ROUTES } from '../config/routes';
import { SERVICE_DETAIL_PAGES } from '../data/pagesContent';
import { PageShell } from '../components/PageShell';
import { ServicesSection } from '../components/ServicesSection';
import { GrowthPricingSection } from '../components/GrowthPricingSection';
import { CaseStudyShowcase } from '../components/CaseStudyShowcase';

interface ServicesPageProps {
  t: TranslationSchema;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onNavigate: (path: PageRoute) => void;
  onSelectServiceForForm: (serviceKey: string) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  t,
  currency,
  onChangeCurrency,
  onNavigate,
  onSelectServiceForForm,
  onBookService,
}) => {
  return (
    <PageShell
      currentRoute="/services"
      kicker="ClickCraft All Services · Transparent Plans"
      headline="Har Business Ke Liye Simple & Results-Driven Growth Services"
      subtitle="Meta Ads, purani car bechne ke ads, Astrology/Numerology funnels, fast websites aur ROI tracking — sab kuch affordable ₹599/week aur custom monthly plans ke saath."
      onNavigate={onNavigate}
      onBookService={onBookService}
      bookLabel="Plan Book Karein"
      bookServiceName={BOOKABLE_SERVICES[0].name}
      whatsappMessage="Hi Amerjeet! Mujhe ClickCraft ki sabhi Services aur best plan ke baare mein jaankari chahiye."
    >
      {/* Quick Links to 5 Dedicated Specialized Service Pages */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Detailed Service Pages
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Apni zaroorat ke hisaab se service chuno
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_PAGE_ROUTES.map((route) => {
              const detail = SERVICE_DETAIL_PAGES[route];
              const meta = SITE_ROUTES[route];
              return (
                <a
                  key={route}
                  href={route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(route);
                  }}
                  className="group flex flex-col justify-between p-6 rounded-2xl bg-stone-50/70 hover:bg-orange-50/70 border border-stone-200 hover:border-orange-300 transition-colors"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                        {detail.kicker}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-black text-slate-950 mb-2 group-hover:text-orange-700 transition-colors">
                      {meta.label}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {detail.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-200/80">
                    <span className="text-sm font-black text-slate-950 tabular-nums">
                      {detail.priceHighlight}{' '}
                      <span className="text-xs font-semibold text-slate-500">
                        {detail.priceUnit}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-black text-orange-600 group-hover:translate-x-0.5 transition-transform">
                      Dekhein
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <ServicesSection
        t={t}
        currency={currency}
        onSelectServiceForForm={onSelectServiceForForm}
        onBookService={onBookService}
      />

      <GrowthPricingSection
        currency={currency}
        onChangeCurrency={onChangeCurrency}
        onBookService={onBookService}
      />

      <CaseStudyShowcase t={t} />
    </PageShell>
  );
};
