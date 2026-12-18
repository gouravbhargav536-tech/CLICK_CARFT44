import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import {
  CurrencyCode,
  CustomBookingDetails,
  formatCurrencyPrice,
  BOOKING_CONFIG,
} from '../config/bookingConfig';
import { PageRoute, SERVICE_PAGE_ROUTES, SITE_ROUTES } from '../config/routes';
import { SERVICE_DETAIL_PAGES } from '../data/pagesContent';
import { PageShell } from '../components/PageShell';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ServiceDetailPageProps {
  route: PageRoute;
  currency: CurrencyCode;
  onNavigate: (path: PageRoute) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  route,
  currency,
  onNavigate,
  onBookService,
}) => {
  const content = SERVICE_DETAIL_PAGES[route];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!content) {
    return null;
  }

  const formattedPrice = formatCurrencyPrice(content.priceINR, content.priceGBP, currency);
  const waHref = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    content.whatsappMessage
  )}`;
  const otherServices = SERVICE_PAGE_ROUTES.filter((r) => r !== route);

  const handleBookThisService = () => {
    onBookService(content.bookableServiceName, {
      customPriceINR: content.priceINR,
      customPriceGBP: content.priceGBP,
      planSummary: `${SITE_ROUTES[route].label} — ${formattedPrice} ${content.priceUnit}`,
      includeWebsiteAddon: content.includesWebsite,
    });
  };

  return (
    <PageShell
      currentRoute={route}
      parentRoute="/services"
      kicker={content.kicker}
      headline={content.headline}
      subtitle={content.subtitle}
      onNavigate={onNavigate}
      onBookService={handleBookThisService}
      bookLabel={`Book Now (${formattedPrice})`}
      bookServiceName={content.bookableServiceName}
      whatsappMessage={content.whatsappMessage}
      heroExtra={
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200"
            >
              <div className="text-xl sm:text-2xl font-display font-black text-orange-600 tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-slate-600 mt-1">{metric.label}</div>
            </div>
          ))}
        </div>
      }
    >
      {/* Problems vs Solutions */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-stone-50 border border-stone-200">
            <p className="text-xs font-black uppercase tracking-widest text-rose-600 mb-2">
              Aam Problem
            </p>
            <h2 className="text-2xl font-display font-black text-slate-950 mb-6">
              Kahan paisa aur customers waste ho rahe hain?
            </h2>
            <ul className="space-y-5">
              {content.problems.map((prob) => (
                <li key={prob.title} className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-black text-slate-950">{prob.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{prob.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-orange-50/60 border border-orange-200/80">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              ClickCraft Solution
            </p>
            <h2 className="text-2xl font-display font-black text-slate-950 mb-6">
              Hum isse simple aur profitable kaise banate hain
            </h2>
            <ul className="space-y-5">
              {content.solutions.map((sol) => (
                <li key={sol.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-black text-slate-950">{sol.title}</h3>
                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">{sol.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-12 sm:py-16 bg-stone-50/70 border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Kaam Kaise Hota Hai
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              4 Simple Steps Mein Campaign Live
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.process.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white border border-stone-200"
              >
                <div className="text-2xl font-display font-black text-orange-600 tabular-nums mb-3">
                  {item.step}
                </div>
                <h3 className="text-base font-black text-slate-950 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables + Pricing Box */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
                Kya-Kya Milega
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                Is Service Mein Included Deliverables
              </h2>
            </div>

            <ul className="space-y-3.5">
              {content.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl bg-stone-50/70 border border-stone-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 rounded-3xl bg-slate-950 text-white shadow-lg space-y-6">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-orange-400">
                  Transparent Pricing
                </p>
                <h3 className="text-xl font-display font-black mt-2">
                  {SITE_ROUTES[route].label}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-display font-black text-white tabular-nums">
                    {formattedPrice}
                  </span>
                  <span className="text-sm font-semibold text-stone-300">
                    {content.priceUnit}
                  </span>
                </div>
                <p className="text-xs text-stone-400 mt-2">
                  No hidden contract. Custom weekly ya monthly options available.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleBookThisService}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-orange-600 hover:bg-orange-500 text-white text-sm font-black transition-colors cursor-pointer"
                >
                  <span>Book Now — {formattedPrice}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-black transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span className="tabular-nums">WhatsApp +91 9376124893</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 sm:py-16 bg-stone-50/70 border-b border-stone-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Aksar Puche Jaane Wale Sawal
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Quick FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {content.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-stone-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-black text-slate-950">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-orange-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-stone-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
                Aur Services Dekhein
              </p>
              <h2 className="text-2xl font-display font-black text-slate-950">
                ClickCraft Ki Baaki Specialized Services
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-black text-orange-600 hover:text-black transition-colors"
            >
              <span>Sabhi Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((otherRoute) => {
              const otherMeta = SITE_ROUTES[otherRoute];
              const otherDetail = SERVICE_DETAIL_PAGES[otherRoute];
              return (
                <a
                  key={otherRoute}
                  href={otherRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(otherRoute);
                  }}
                  className="group p-5 rounded-2xl bg-stone-50/70 hover:bg-orange-50/70 border border-stone-200 hover:border-orange-300 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="text-base font-black text-slate-950 group-hover:text-orange-700 transition-colors">
                      {otherMeta.label}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {otherDetail.kicker}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-black text-orange-600">
                    <span className="tabular-nums">{otherDetail.priceHighlight}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
