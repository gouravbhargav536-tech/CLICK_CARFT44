import React, { useState } from 'react';
import {
  Megaphone,
  TrendingUp,
  Layers,
  BarChart,
  Lightbulb,
  Car,
  Compass,
  Layout,
  ArrowRight,
  Check,
  Gem,
  GraduationCap,
  CalendarRange,
  Calculator,
} from 'lucide-react';
import { TranslationSchema, ServiceId } from '../types';
import {
  BOOKING_CONFIG,
  CurrencyCode,
  CustomBookingDetails,
  formatCurrencyPrice,
} from '../config/bookingConfig';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  t: TranslationSchema;
  currency: CurrencyCode;
  onSelectServiceForForm: (formKey: string) => void;
  onBookService: (serviceName: string, customDetails?: CustomBookingDetails) => void;
}

interface FeaturedPackageCard {
  id: string;
  category: 'weekly' | 'packages' | 'specialized';
  title: string;
  tagline: string;
  description: string;
  priceINR: number;
  priceGBP: number;
  unitLabel: string;
  includesWebsite: boolean;
  benefits: string[];
  icon: React.ReactNode;
  formKey: string;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  t,
  currency,
  onSelectServiceForForm,
  onBookService,
}) => {
  const [filter, setFilter] = useState<'all' | 'meta' | 'packages' | 'specialized'>('all');

  const getServiceIcon = (id: ServiceId) => {
    switch (id) {
      case 'digital-marketing':
        return <Megaphone className="w-5 h-5 text-blue-600" />;
      case 'business-growth':
        return <TrendingUp className="w-5 h-5 text-emerald-600" />;
      case 'advertising':
        return <Layers className="w-5 h-5 text-orange-600" />;
      case 'business-analytics':
        return <BarChart className="w-5 h-5 text-blue-700" />;
      case 'creative-strategy':
        return <Lightbulb className="w-5 h-5 text-amber-600" />;
      case 'sell-car':
        return <Car className="w-5 h-5 text-orange-600" />;
      case 'astrology-ads':
        return <Compass className="w-5 h-5 text-indigo-600" />;
      case 'landing-page':
        return <Layout className="w-5 h-5 text-purple-600" />;
      default:
        return <Megaphone className="w-5 h-5 text-blue-600" />;
    }
  };

  // Standardized pricing display for the 8 core translation-backed services
  const getServicePriceMeta = (id: ServiceId) => {
    switch (id) {
      case 'astrology-ads':
        return {
          priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
          priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
          unitLabel: '/ 2 days (without site)',
          includesWebsite: false,
        };
      case 'landing-page':
        return {
          priceINR: BOOKING_CONFIG.WEBSITE_ADDON_INR,
          priceGBP: BOOKING_CONFIG.WEBSITE_ADDON_GBP,
          unitLabel: 'one-time website',
          includesWebsite: true,
        };
      case 'business-growth':
        return {
          priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR * 4,
          priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP * 4,
          unitLabel: '/ month (4 weeks)',
          includesWebsite: false,
        };
      default:
        return {
          priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
          priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
          unitLabel: '/ week',
          includesWebsite: false,
        };
    }
  };

  // Additional Agency Packages treated with equal priority alongside core services
  const additionalPackageCards: FeaturedPackageCard[] = [
    {
      id: 'weekly-starter-ads',
      category: 'weekly',
      title: 'Weekly Starter Ad Plan',
      tagline: 'Flexible Per-Week & Custom Month Scaling',
      description:
        'Start generating daily WhatsApp leads for any local shop or service starting at just ₹599/week. Scale week-by-week or switch to monthly.',
      priceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
      priceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
      unitLabel: '/ week',
      includesWebsite: false,
      benefits: [
        'Customizable weeks & monthly duration',
        'Direct WhatsApp & Call lead campaigns',
        'Optional Conversion Website (+₹5,000)',
      ],
      icon: <CalendarRange className="w-5 h-5 text-orange-600" />,
      formKey: 'Boost Your Contact',
    },
    {
      id: 'astrology-numerology-ads',
      category: 'specialized',
      title: 'Astrology & Numerology Ad Campaign',
      tagline: '2-Day Consultation Ad Pack (Without Website)',
      description:
        'Dedicated 2-day ad campaign for Astrologers, Numerologists & Vastu consultants to get paid WhatsApp inquiries without needing a website.',
      priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
      priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
      unitLabel: '/ 2 days (no site)',
      includesWebsite: false,
      benefits: [
        '₹566 per 2-day ad campaign (without website)',
        'Policy-safe creative hooks & WhatsApp flow',
        'Optional Website add-on anytime (+₹5,000)',
      ],
      icon: <Compass className="w-5 h-5 text-indigo-600" />,
      formKey: 'Astrology Ads',
    },
    {
      id: 'jewellery-monthly-plan',
      category: 'packages',
      title: 'Jewellery Business Monthly Plan (Site + Ads)',
      tagline: 'Complete Jewellery Website + 30-Day Bridal Ads',
      description:
        'Full 1-month jewellery business growth package: custom jewellery brand website plus high-intent Kundan, Gold & Bridal Meta ads.',
      priceINR: BOOKING_CONFIG.JEWELLERY_MONTHLY_INR,
      priceGBP: BOOKING_CONFIG.JEWELLERY_MONTHLY_GBP,
      unitLabel: '/ month',
      includesWebsite: true,
      benefits: [
        'Custom Jewellery Website included',
        '4K Gold & Bridal reel ad management',
        'VIP WhatsApp catalog & showroom visit leads',
      ],
      icon: <Gem className="w-5 h-5 text-amber-600" />,
      formKey: 'Boost Your Contact',
    },
    {
      id: 'coaching-monthly-plan',
      category: 'packages',
      title: 'Coaching & EdTech Monthly Plan (Site + Ads)',
      tagline: 'Coaching Website + Student Admission Funnel',
      description:
        'End-to-end monthly growth plan for coaching institutes, tutors & edtech founders — includes coaching website and student batch lead ads.',
      priceINR: BOOKING_CONFIG.COACHING_MONTHLY_INR,
      priceGBP: BOOKING_CONFIG.COACHING_MONTHLY_GBP,
      unitLabel: '/ month',
      includesWebsite: true,
      benefits: [
        'Coaching & Course Website included',
        'Student & parent admission lead generation',
        'Automated WhatsApp demo pass & syllabus',
      ],
      icon: <GraduationCap className="w-5 h-5 text-blue-600" />,
      formKey: 'Boost Your Contact',
    },
  ];

  const filteredAdditional = additionalPackageCards.filter((pkg) => {
    if (filter === 'all') return true;
    if (filter === 'meta') return pkg.category === 'weekly';
    if (filter === 'packages') return pkg.category === 'packages';
    if (filter === 'specialized') return pkg.category === 'specialized';
    return true;
  });

  const filteredItems = t.services.items.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'meta')
      return ['digital-marketing', 'business-growth', 'advertising', 'business-analytics'].includes(item.id);
    if (filter === 'packages')
      return ['landing-page', 'creative-strategy'].includes(item.id);
    if (filter === 'specialized')
      return ['sell-car', 'astrology-ads'].includes(item.id);
    return true;
  });

  const totalVisibleCount = additionalPackageCards.length + t.services.items.length;

  return (
    <section id="services" className="py-20 sm:py-28 bg-white border-b border-stone-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-bold tracking-wider uppercase text-orange-600">
              {t.services.tag}
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-display font-black text-black tracking-tight">
              {t.services.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-700 font-medium">
              {t.services.subtitle}
            </p>
          </div>

          {/* Balanced Filter Tabs for All Services */}
          <div className="flex items-center gap-1.5 p-1 bg-stone-100 border border-stone-200 rounded-full self-start md:self-auto overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-600 hover:text-black'
              }`}
            >
              All Services ({totalVisibleCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('meta')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                filter === 'meta'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-600 hover:text-black'
              }`}
            >
              Weekly & Meta Ads
            </button>
            <button
              type="button"
              onClick={() => setFilter('packages')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                filter === 'packages'
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-slate-600 hover:text-black'
              }`}
            >
              Sites, Jewellery & Coaching
            </button>
            <button
              type="button"
              onClick={() => setFilter('specialized')}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                filter === 'specialized'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-600 hover:text-black'
              }`}
            >
              Astrology & Car Ads
            </button>
          </div>
        </div>

        {/* Equal-Priority Grid Covering All Plans & Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Core Flagship Pricing Packages (Weekly ₹599, Astrology/Numerology ₹566/2d, Jewellery ₹15k, Coaching ₹30k) */}
          {filteredAdditional.map((pkg, idx) => {
            const displayPrice = formatCurrencyPrice(pkg.priceINR, pkg.priceGBP, currency);
            return (
              <TiltCard key={pkg.id} glowColor="rgba(249, 115, 22, 0.22)" className="h-full">
                <div className="h-full relative rounded-3xl p-6 bg-white border-2 border-stone-200/90 hover:border-black hover:shadow-xl hover:shadow-stone-200/80 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm shrink-0">
                        {pkg.icon}
                      </div>
                      <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-black tabular-nums">
                        {displayPrice} <span className="font-semibold text-[11px]">{pkg.unitLabel}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-display font-black text-black group-hover:text-orange-600 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 mt-1 mb-3">
                      {pkg.tagline}
                    </p>

                    <p className="text-sm text-slate-700 leading-relaxed mb-5 font-normal">
                      {pkg.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {pkg.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2.5 text-xs text-slate-600 font-medium">
                          <Check className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        onBookService(pkg.title, {
                          customPriceINR: pkg.priceINR,
                          customPriceGBP: pkg.priceGBP,
                          planSummary: `${displayPrice} ${pkg.unitLabel}`,
                          includeWebsiteAddon: pkg.includesWebsite,
                        })
                      }
                      className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 text-xs font-black text-slate-950 transition-all cursor-pointer group/btn shadow-md"
                    >
                      <span>Book Now ({displayPrice})</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950 transition-transform group-hover/btn:translate-x-1" />
                    </button>

                    <a
                      href="#plan-calculator"
                      className="w-full flex items-center justify-center gap-1.5 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-[11px] font-bold text-slate-700 transition-colors"
                    >
                      <Calculator className="w-3 h-3" />
                      <span>Customize Weeks / Months</span>
                    </a>
                  </div>
                </div>
              </TiltCard>
            );
          })}

          {/* All 8 Core Agency Services Cards (Equal Layout + Transparent Price Badges) */}
          {filteredItems.map((service, idx) => {
            const priceMeta = getServicePriceMeta(service.id);
            const displayPrice = formatCurrencyPrice(
              priceMeta.priceINR,
              priceMeta.priceGBP,
              currency
            );

            // Use explicit Astrology & Numerology label on astrology-ads card for clarity
            const modalServiceName =
              service.id === 'astrology-ads'
                ? 'Astrology & Numerology Ad Campaign'
                : service.id === 'landing-page'
                  ? 'Website / Landing Page Creation'
                  : service.title;

            return (
              <TiltCard key={service.id} glowColor="rgba(37, 99, 235, 0.2)" className="h-full">
                <div className="h-full relative rounded-3xl p-6 bg-white border-2 border-stone-200/90 transition-all duration-300 flex flex-col justify-between hover:border-black hover:shadow-xl hover:shadow-stone-200/80 group">
                  <div>
                    {/* Top Bar inside card */}
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <div className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm shrink-0">
                        {getServiceIcon(service.id)}
                      </div>
                      <span className="px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-slate-800 text-xs font-black tabular-nums">
                        {displayPrice} <span className="font-semibold text-[11px] text-slate-500">{priceMeta.unitLabel}</span>
                      </span>
                    </div>

                    {/* Title and Tagline */}
                    <h3 className="text-lg font-display font-black text-black group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 mt-1 mb-3">
                      {service.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-slate-700 leading-relaxed mb-5 font-normal">
                      {service.description}
                    </p>

                    {/* Bullet Benefits */}
                    <div className="space-y-2 mb-6">
                      {service.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2.5 text-xs text-slate-600 font-medium">
                          <Check className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions: Gold Book Now Modal Button + Existing Quick Form Option */}
                  <div className="mt-auto space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        onBookService(modalServiceName, {
                          customPriceINR: priceMeta.priceINR,
                          customPriceGBP: priceMeta.priceGBP,
                          planSummary: `${displayPrice} ${priceMeta.unitLabel}`,
                          includeWebsiteAddon: priceMeta.includesWebsite,
                        })
                      }
                      className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 text-xs font-black text-slate-950 transition-all cursor-pointer group/btn shadow-md"
                    >
                      <span>Book Now ({displayPrice})</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950 transition-transform group-hover/btn:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForForm(service.formKey)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-[11px] font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      <span>{t.services.requestBtn} ({`0${idx + 1}`})</span>
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Clean CTA Bar linking to Custom Week & Month Plan Calculator */}
        <div className="mt-12 rounded-3xl p-6 sm:p-8 bg-stone-50 border-2 border-stone-200 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-display font-black text-slate-900">
                Customize Weeks, Months & Website Add-on (+₹5,000)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Combine any Weekly (₹599/wk), Astrology & Numerology 2-Day (₹566), Jewellery (₹15,000/mo), or Coaching (₹30,000/mo) plan using our live price calculator.
              </p>
            </div>
          </div>

          <a
            href="#plan-calculator"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-black text-white text-xs sm:text-sm font-black shadow-lg transition-transform hover:scale-[1.02] shrink-0"
          >
            <span>Open Price Calculator</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </a>
        </div>
      </div>
    </section>
  );
};
