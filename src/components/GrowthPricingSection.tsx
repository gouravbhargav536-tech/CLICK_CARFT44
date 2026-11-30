import React, { useState, useMemo } from 'react';
import {
  Check,
  Crown,
  ArrowRight,
  Calculator,
  Globe,
  Calendar,
  Minus,
  Plus,
  MessageCircle,
} from 'lucide-react';
import {
  BOOKING_CONFIG,
  BOOKABLE_SERVICES,
  GROWTH_PRICING_CARDS,
  CurrencyCode,
  CustomBookingDetails,
  formatCurrencyPrice,
} from '../config/bookingConfig';

interface GrowthPricingSectionProps {
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onBookService: (serviceName: string, customDetails?: CustomBookingDetails) => void;
}

type BillingCycle = '2day' | 'week' | 'month';

export const GrowthPricingSection: React.FC<GrowthPricingSectionProps> = ({
  currency,
  onChangeCurrency,
  onBookService,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('weekly-starter-ads');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('week');
  const [durationCount, setDurationCount] = useState<number>(1);
  const [addWebsite, setAddWebsite] = useState<boolean>(false);

  const selectedService = useMemo(() => {
    return (
      BOOKABLE_SERVICES.find((s) => s.id === selectedServiceId) || BOOKABLE_SERVICES[0]
    );
  }, [selectedServiceId]);

  const isAstroOrNumerology =
    selectedService.id === 'astrology-numerology-ads' ||
    selectedService.id === 'astrology-ads' ||
    selectedService.id === 'numerology-growth-plan';

  const isJewelleryMonthly = selectedService.id === 'jewellery-monthly-plan';
  const isCoachingMonthly = selectedService.id === 'coaching-monthly-plan';
  const isStandaloneWebsite =
    selectedService.id === 'website-creation' || selectedService.id === 'landing-page';

  const websiteAlreadyIncluded = Boolean(selectedService.includesWebsite);

  // When changing service in the calculator, pick the clearest default billing unit
  const handleServiceChange = (newId: string) => {
    setSelectedServiceId(newId);
    setDurationCount(1);

    if (
      newId === 'astrology-numerology-ads' ||
      newId === 'astrology-ads' ||
      newId === 'numerology-growth-plan'
    ) {
      setBillingCycle('2day');
      setAddWebsite(false);
    } else if (newId === 'jewellery-monthly-plan' || newId === 'coaching-monthly-plan') {
      setBillingCycle('month');
      setAddWebsite(false);
    } else if (newId === 'website-creation' || newId === 'landing-page') {
      setBillingCycle('week');
      setAddWebsite(false);
    } else if (newId === 'business-growth') {
      setBillingCycle('month');
    } else {
      setBillingCycle('week');
    }
  };

  // Compute exact INR & GBP campaign cost + optional ₹5,000 website add-on
  const calculation = useMemo(() => {
    let baseINR = 0;
    let baseGBP = 0;
    let unitSummary = '';

    if (isStandaloneWebsite) {
      baseINR = BOOKING_CONFIG.WEBSITE_ADDON_INR;
      baseGBP = BOOKING_CONFIG.WEBSITE_ADDON_GBP;
      unitSummary = 'One-Time Website Creation (No Recurring Ads)';

      // Optional recurring ad management alongside standalone website if user picks > 0 or toggles cycle?
      // Keep standalone website crystal-clear at ₹5,000 base
      return {
        adCostINR: 0,
        adCostGBP: 0,
        websiteCostINR: baseINR,
        websiteCostGBP: baseGBP,
        totalINR: baseINR,
        totalGBP: baseGBP,
        unitSummary,
        websiteLabel: 'Included (₹5,000 Website)',
      };
    }

    if (isJewelleryMonthly) {
      if (billingCycle === 'month') {
        baseINR = BOOKING_CONFIG.JEWELLERY_MONTHLY_INR * durationCount;
        baseGBP = BOOKING_CONFIG.JEWELLERY_MONTHLY_GBP * durationCount;
        unitSummary = `${durationCount} Month${durationCount > 1 ? 's' : ''} Jewellery Site + Ads (₹15,000/mo)`;
      } else if (billingCycle === 'week') {
        // Weekly extension / starter ads ₹599/wk + base ₹15,000 site+month or pure weekly ₹599/wk
        baseINR = BOOKING_CONFIG.WEEKLY_PLAN_INR * durationCount;
        baseGBP = BOOKING_CONFIG.WEEKLY_PLAN_GBP * durationCount;
        unitSummary = `${durationCount} Week${durationCount > 1 ? 's' : ''} Jewellery Weekly Ad Plan (₹599/wk)`;
      } else {
        baseINR = Math.round(BOOKING_CONFIG.JEWELLERY_MONTHLY_INR / 15) * durationCount;
        baseGBP = 10 * durationCount;
        unitSummary = `${durationCount * 2} Days Jewellery Sprint Ads`;
      }

      const siteAddonINR =
        billingCycle === 'week' && addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_INR : 0;
      const siteAddonGBP =
        billingCycle === 'week' && addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_GBP : 0;

      return {
        adCostINR: baseINR,
        adCostGBP: baseGBP,
        websiteCostINR: billingCycle === 'month' ? 0 : siteAddonINR,
        websiteCostGBP: billingCycle === 'month' ? 0 : siteAddonGBP,
        totalINR: baseINR + siteAddonINR,
        totalGBP: baseGBP + siteAddonGBP,
        unitSummary,
        websiteLabel:
          billingCycle === 'month'
            ? 'Website Included in ₹15,000/mo Plan'
            : addWebsite
              ? '+ ₹5,000 Website Add-on'
              : 'Without Website (Ad Campaign Only)',
      };
    }

    if (isCoachingMonthly) {
      if (billingCycle === 'month') {
        baseINR = BOOKING_CONFIG.COACHING_MONTHLY_INR * durationCount;
        baseGBP = BOOKING_CONFIG.COACHING_MONTHLY_GBP * durationCount;
        unitSummary = `${durationCount} Month${durationCount > 1 ? 's' : ''} Coaching Site + Ads (₹30,000/mo)`;
      } else if (billingCycle === 'week') {
        baseINR = BOOKING_CONFIG.WEEKLY_PLAN_INR * durationCount;
        baseGBP = BOOKING_CONFIG.WEEKLY_PLAN_GBP * durationCount;
        unitSummary = `${durationCount} Week${durationCount > 1 ? 's' : ''} Coaching Weekly Ads (₹599/wk)`;
      } else {
        baseINR = Math.round(BOOKING_CONFIG.COACHING_MONTHLY_INR / 15) * durationCount;
        baseGBP = 20 * durationCount;
        unitSummary = `${durationCount * 2} Days Coaching Sprint Ads`;
      }

      const siteAddonINR =
        billingCycle === 'week' && addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_INR : 0;
      const siteAddonGBP =
        billingCycle === 'week' && addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_GBP : 0;

      return {
        adCostINR: baseINR,
        adCostGBP: baseGBP,
        websiteCostINR: siteAddonINR,
        websiteCostGBP: siteAddonGBP,
        totalINR: baseINR + siteAddonINR,
        totalGBP: baseGBP + siteAddonGBP,
        unitSummary,
        websiteLabel:
          billingCycle === 'month'
            ? 'Website Included in ₹30,000/mo Plan'
            : addWebsite
              ? '+ ₹5,000 Website Add-on'
              : 'Without Website (Ad Campaign Only)',
      };
    }

    if (isAstroOrNumerology) {
      if (billingCycle === '2day') {
        baseINR = BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR * durationCount;
        baseGBP = BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP * durationCount;
        unitSummary = `${durationCount} × 2-Day Pack (${durationCount * 2} Days @ ₹566/2 days)`;
      } else if (billingCycle === 'week') {
        // 1 week = 3.5 × 2 days (₹1,981/wk) or 4 packs; exact pro-rata: Math.round((566/2)*7) = 1981
        const weeklyAstroINR = Math.round((BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR / 2) * 7);
        const weeklyAstroGBP = 21;
        baseINR = weeklyAstroINR * durationCount;
        baseGBP = weeklyAstroGBP * durationCount;
        unitSummary = `${durationCount} Week${durationCount > 1 ? 's' : ''} (${durationCount * 7} Days @ ₹566/2 days rate)`;
      } else {
        // 1 month = 30 days = 15 × 2-day packs = ₹8,490
        const monthlyAstroINR = BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR * 15;
        const monthlyAstroGBP = BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP * 15;
        baseINR = monthlyAstroINR * durationCount;
        baseGBP = monthlyAstroGBP * durationCount;
        unitSummary = `${durationCount} Month${durationCount > 1 ? 's' : ''} (${durationCount * 15} × 2-day packs @ ₹566/2 days)`;
      }

      const siteAddonINR = addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_INR : 0;
      const siteAddonGBP = addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_GBP : 0;

      return {
        adCostINR: baseINR,
        adCostGBP: baseGBP,
        websiteCostINR: siteAddonINR,
        websiteCostGBP: siteAddonGBP,
        totalINR: baseINR + siteAddonINR,
        totalGBP: baseGBP + siteAddonGBP,
        unitSummary,
        websiteLabel: addWebsite
          ? '+ ₹5,000 Website Added'
          : 'Without Website (₹566 / 2 Days Ad Only)',
      };
    }

    // Standard Weekly / Monthly Business Plans (₹599 / week)
    if (billingCycle === '2day') {
      const twoDayINR = Math.round((BOOKING_CONFIG.WEEKLY_PLAN_INR / 7) * 2); // ~₹171
      const twoDayGBP = 2;
      baseINR = twoDayINR * durationCount;
      baseGBP = twoDayGBP * durationCount;
      unitSummary = `${durationCount * 2} Days Starter Ads`;
    } else if (billingCycle === 'week') {
      baseINR = BOOKING_CONFIG.WEEKLY_PLAN_INR * durationCount;
      baseGBP = BOOKING_CONFIG.WEEKLY_PLAN_GBP * durationCount;
      unitSummary = `${durationCount} Week${durationCount > 1 ? 's' : ''} Plan @ ₹599/week`;
    } else {
      // 1 Month = 4 Weeks * ₹599 = ₹2,396
      const monthlyStdINR = BOOKING_CONFIG.WEEKLY_PLAN_INR * 4;
      const monthlyStdGBP = BOOKING_CONFIG.WEEKLY_PLAN_GBP * 4;
      baseINR = monthlyStdINR * durationCount;
      baseGBP = monthlyStdGBP * durationCount;
      unitSummary = `${durationCount} Month${durationCount > 1 ? 's' : ''} (${durationCount * 4} Weeks @ ₹599/wk)`;
    }

    const siteAddonINR = addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_INR : 0;
    const siteAddonGBP = addWebsite ? BOOKING_CONFIG.WEBSITE_ADDON_GBP : 0;

    return {
      adCostINR: baseINR,
      adCostGBP: baseGBP,
      websiteCostINR: siteAddonINR,
      websiteCostGBP: siteAddonGBP,
      totalINR: baseINR + siteAddonINR,
      totalGBP: baseGBP + siteAddonGBP,
      unitSummary,
      websiteLabel: addWebsite ? '+ ₹5,000 Website Add-on' : 'Without Website (Ads Only)',
    };
  }, [
    selectedService,
    billingCycle,
    durationCount,
    addWebsite,
    isStandaloneWebsite,
    isJewelleryMonthly,
    isCoachingMonthly,
    isAstroOrNumerology,
  ]);

  const totalFormatted = formatCurrencyPrice(
    calculation.totalINR,
    calculation.totalGBP,
    currency
  );

  const whatsappCustomQuoteUrl = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ${BOOKING_CONFIG.CONSULTANT_NAME}! I calculated a custom plan on ClickCraft:\n• Service: ${selectedService.name}\n• Duration: ${calculation.unitSummary}\n• Website: ${calculation.websiteLabel}\n• Total Estimated Price: ${totalFormatted}\nPlease help me start this campaign!`
  )}`;

  const handleBookCalculatedPlan = () => {
    onBookService(selectedService.name, {
      customPriceINR: calculation.totalINR,
      customPriceGBP: calculation.totalGBP,
      planSummary: `${calculation.unitSummary} | ${calculation.websiteLabel}`,
      includeWebsiteAddon: addWebsite || websiteAlreadyIncluded,
    });
  };

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-slate-950 text-white border-b border-slate-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + INR / GBP Toggle */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-black uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>All Services Pricing & Custom Plan Calculator</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
            Transparent Plans For Every Business
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Start from ₹599/week or ₹566 per 2 days for Astrology & Numerology ads — or choose full monthly Site + Ads packages for Jewellery (₹15,000) & Coaching (₹30,000).
          </p>

          {/* INR / GBP Currency Toggle */}
          <div className="inline-flex items-center gap-2 p-1.5 mt-6 rounded-full bg-slate-900 border border-slate-700 shadow-inner">
            <button
              type="button"
              onClick={() => onChangeCurrency('INR')}
              className={`px-5 py-2 rounded-full text-xs font-black transition-all cursor-pointer ${
                currency === 'INR'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🇮🇳 India (INR ₹)
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('GBP')}
              className={`px-5 py-2 rounded-full text-xs font-black transition-all cursor-pointer ${
                currency === 'GBP'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🇬🇧 UK / Global (GBP £)
            </button>
          </div>
        </div>

        {/* 4 Balanced Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {GROWTH_PRICING_CARDS.map((card) => {
            const displayPrice = formatCurrencyPrice(
              card.priceINR,
              card.priceGBP,
              currency
            );

            return (
              <div
                key={card.id}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  card.isHighlighted
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/30 border-2 border-[#D4AF37] shadow-2xl shadow-amber-900/25 lg:-translate-y-1.5'
                    : 'bg-slate-900/90 border border-slate-800 hover:border-slate-600'
                }`}
              >
                {card.badgeText && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1 whitespace-nowrap ${
                      card.isHighlighted
                        ? 'bg-gradient-to-r from-[#D4AF37] via-amber-300 to-[#C59B27] text-slate-950'
                        : 'bg-slate-800 border border-slate-600 text-amber-300'
                    }`}
                  >
                    {card.isHighlighted && <Crown className="w-3 h-3" />}
                    <span>{card.badgeText}</span>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-display font-black text-white mt-2">
                    {card.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 mb-5 min-h-[42px]">
                    {card.tagline}
                  </p>

                  {/* Price */}
                  <div className="pb-4 mb-4 border-b border-slate-800 flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-3xl font-display font-black text-[#D4AF37] tabular-nums">
                      {displayPrice}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {card.unitLabel}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2.5 mb-7">
                    {card.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gold Book Now Button on Every Pricing Card */}
                <button
                  type="button"
                  onClick={() =>
                    onBookService(card.name, {
                      customPriceINR: card.priceINR,
                      customPriceGBP: card.priceGBP,
                      planSummary: `${displayPrice} ${card.unitLabel}`,
                      includeWebsiteAddon:
                        card.id === 'jewellery-monthly-plan' ||
                        card.id === 'coaching-monthly-plan',
                    })
                  }
                  className="w-full flex items-center justify-between px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

        {/* =================================================================
            CUSTOM WEEK / MONTH / WEBSITE PRICE CALCULATOR (ALL SERVICES)
            ================================================================= */}
        <div
          id="plan-calculator"
          className="mt-14 rounded-3xl bg-slate-900 border-2 border-[#D4AF37]/60 p-6 sm:p-8 lg:p-10 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400 mb-1.5">
                <Calculator className="w-4 h-4" />
                <span>Custom Week & Month Plan Calculator</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                Calculate Your Custom Campaign + Website Price
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Pick any service, customize weeks or months, and optionally add a ₹5,000 Website.
              </p>
            </div>

            <div className="text-left md:text-right shrink-0">
              <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">
                Website Add-On Rate
              </span>
              <span className="text-base sm:text-lg font-black text-amber-400">
                + {formatCurrencyPrice(BOOKING_CONFIG.WEBSITE_ADDON_INR, BOOKING_CONFIG.WEBSITE_ADDON_GBP, currency)} (One-time)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-7 items-start">
            {/* Left Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Service Dropdown */}
              <div>
                <label
                  htmlFor="calc-service-select"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2"
                >
                  1. Select Service / Category
                </label>
                <select
                  id="calc-service-select"
                  value={selectedServiceId}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
                >
                  {BOOKABLE_SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {svc.name} — {formatCurrencyPrice(svc.priceINR, svc.priceGBP, currency)} {svc.billingUnit}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Billing Cycle (Week / Month / 2-Day Pack) */}
              {!isStandaloneWebsite && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>2. Choose Plan Cycle</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-950 border border-slate-800">
                      <button
                        type="button"
                        onClick={() => setBillingCycle('week')}
                        className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          billingCycle === 'week'
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Per Week
                      </button>
                      <button
                        type="button"
                        onClick={() => setBillingCycle('month')}
                        className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          billingCycle === 'month'
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Per Month
                      </button>
                      <button
                        type="button"
                        onClick={() => setBillingCycle('2day')}
                        className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          billingCycle === '2day'
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        2-Day Pack
                      </button>
                    </div>
                  </div>

                  {/* 3. Duration Quantity Stepper */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      3. Customize Duration (
                      {billingCycle === 'week'
                        ? 'Weeks'
                        : billingCycle === 'month'
                          ? 'Months'
                          : '2-Day Packs'}
                      )
                    </label>
                    <div className="flex items-center justify-between px-3 py-1.5 rounded-2xl bg-slate-950 border border-slate-700">
                      <button
                        type="button"
                        onClick={() => setDurationCount((c) => Math.max(1, c - 1))}
                        aria-label="Decrease duration"
                        className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-base font-black text-amber-400 tabular-nums">
                        {durationCount}{' '}
                        {billingCycle === 'week'
                          ? durationCount === 1
                            ? 'Week'
                            : 'Weeks'
                          : billingCycle === 'month'
                            ? durationCount === 1
                              ? 'Month'
                              : 'Months'
                            : `× 2 Days (${durationCount * 2}d)`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDurationCount((c) => Math.min(12, c + 1))}
                        aria-label="Increase duration"
                        className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Optional Website Add-On (+₹5,000) */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Globe className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">
                      Add Conversion Website / Landing Page
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isStandaloneWebsite || ((isJewelleryMonthly || isCoachingMonthly) && billingCycle === 'month')
                        ? 'Website development is already included in this package!'
                        : `Standard website price is ${formatCurrencyPrice(BOOKING_CONFIG.WEBSITE_ADDON_INR, BOOKING_CONFIG.WEBSITE_ADDON_GBP, currency)}. Keep unchecked for Ads Only (without website).`}
                    </p>
                  </div>
                </div>

                {isStandaloneWebsite || ((isJewelleryMonthly || isCoachingMonthly) && billingCycle === 'month') ? (
                  <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black shrink-0 self-start sm:self-center">
                    Website Included
                  </span>
                ) : (
                  <label className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900 border border-slate-700 hover:border-amber-400 cursor-pointer shrink-0 self-start sm:self-center select-none">
                    <input
                      type="checkbox"
                      checked={addWebsite}
                      onChange={(e) => setAddWebsite(e.target.checked)}
                      className="w-4 h-4 rounded text-amber-400 focus:ring-amber-400 cursor-pointer"
                    />
                    <span className="text-xs font-black text-amber-300">
                      + {formatCurrencyPrice(BOOKING_CONFIG.WEBSITE_ADDON_INR, BOOKING_CONFIG.WEBSITE_ADDON_GBP, currency)} Add Site
                    </span>
                  </label>
                )}
              </div>
            </div>

            {/* Right Live Price Summary Card (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl bg-slate-950 border border-slate-700 p-6 space-y-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  Live Estimate Breakdown
                </span>
                <h4 className="text-lg font-black text-white mt-0.5">
                  {selectedService.name}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {calculation.unitSummary}
                </p>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm border-y border-slate-800 py-4">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Ad Campaign Cost:</span>
                  <span className="font-bold text-white tabular-nums">
                    {formatCurrencyPrice(calculation.adCostINR, calculation.adCostGBP, currency)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Website Status:</span>
                  <span className="font-bold text-amber-300 tabular-nums">
                    {calculation.websiteCostINR > 0
                      ? `+ ${formatCurrencyPrice(calculation.websiteCostINR, calculation.websiteCostGBP, currency)}`
                      : isStandaloneWebsite || ((isJewelleryMonthly || isCoachingMonthly) && billingCycle === 'month')
                        ? 'Included'
                        : 'Without Site (₹0)'}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimated Total
                </span>
                <span className="text-3xl sm:text-4xl font-display font-black text-[#D4AF37] tabular-nums">
                  {totalFormatted}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleBookCalculatedPlan}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <span>Book This Custom Plan</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </button>

                <a
                  href={whatsappCustomQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Send Estimate on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
