import React from 'react';
import { TranslationSchema } from '../types';
import { BOOKING_CONFIG, CustomBookingDetails } from '../config/bookingConfig';
import { ArrowRight, MessageCircle, CheckCircle2, Gift, Crown, Award } from 'lucide-react';

interface DiwaliSpecialSectionProps {
  t: TranslationSchema;
  onBookService?: (serviceName: string, customDetails?: CustomBookingDetails) => void;
}

export const DiwaliSpecialSection: React.FC<DiwaliSpecialSectionProps> = ({
  onBookService,
}) => {
  const featuredOffers = [
    {
      id: 'coaching-admissions-package',
      serviceName: 'Coaching & EdTech Monthly Plan (Site + Ads)',
      priceINR: BOOKING_CONFIG.COACHING_MONTHLY_INR,
      priceGBP: BOOKING_CONFIG.COACHING_MONTHLY_GBP,
      priceLabel: '₹30,000 / Month (Site + Ads)',
      includesWebsite: true,
      title: '🎓 Coaching & EdTech Admissions Campaign',
      tagline: 'Fill Your Classrooms with Verified Student Leads',
      badge: '📚 Student Batch Admissions',
      target: 'Coaching Institutes, Tutors & Tech Schools',
      benefits: [
        'Complete Coaching Website + Monthly Ad Campaigns (₹30,000)',
        'Target 10th, 12th, NEET & JEE Aspirants in 30km radius',
        'Automated WhatsApp Demo Class Booking & Prospectus Delivery',
        'Dedicated Teacher Reel Hooks & Class Testimonial Campaigns',
      ],
      whatsappMsg: 'Hi Amerjeet! मुझे कोचिंग इंस्टिट्यूट एडमिशन पैकेज (₹30,000/Month Site + Ads) की जानकारी चाहिए।',
      buttonText: 'Get Coaching Lead Ads',
    },
    {
      id: 'astrology-numerology-package',
      serviceName: 'Astrology & Numerology Ad Campaign',
      priceINR: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_INR,
      priceGBP: BOOKING_CONFIG.ASTRO_NUMEROLOGY_2DAY_GBP,
      priceLabel: '₹566 / 2 Days (No Site)',
      includesWebsite: false,
      title: '🔮 Astrology & Numerology Ad Campaign',
      tagline: 'Daily Paid WhatsApp Consultations Without Website',
      badge: '✨ 2-Day Fast Ad Pack',
      target: 'Astrologers, Numerologists & Vastu Experts',
      benefits: [
        '₹566 per 2-day ad campaign (without website)',
        'Meta policy-compliant consultation hooks & creatives',
        'Direct WhatsApp & Call inquiries from Pan-India & NRIs',
        'Optional Website Add-on anytime (+₹5,000)',
      ],
      whatsappMsg: 'Hi Amerjeet! मुझे Astrology & Numerology 2-Day Ad Campaign (₹566 Without Website) शुरू करवाना है।',
      buttonText: 'Start 2-Day Astro Ads',
    },
  ];

  return (
    <section id="featured-packages" className="py-16 sm:py-24 bg-white border-b border-stone-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-100 border border-stone-300 text-slate-900 text-xs font-black uppercase tracking-wider mb-4 shadow-sm">
            <Award className="w-4 h-4 text-orange-600" />
            <span>Featured Industry Growth Packages</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            ज्वेलरी, चूड़ियाँ और बिज़नेस <span className="text-orange-600">Growth Packages</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium">
            1 Month Full Growth Packages engineered to turn browsers into paying buyers. Direct 1-click WhatsApp order integration.
          </p>
        </div>

        {/* Featured 2 Priority Packages (Jewellery & Bangles) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Priority Card 1: Jewellery 1 Month Package */}
          <div className="bg-white rounded-3xl border-2 border-stone-200 shadow-xl overflow-hidden hover:border-orange-500 transition-all duration-300 flex flex-col md:flex-row group">
            <div className="h-48 sm:h-56 md:h-auto md:w-5/12 relative shrink-0 bg-stone-100 overflow-hidden">
              <img
                src="https://i.postimg.cc/kX4WV50g/image-20261106-104139.jpg"
                alt="1 Month Jewellery Growth Package"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" />
                <span>1 Month Package</span>
              </div>
            </div>

            <div className="md:w-7/12 p-5 sm:p-6 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-extrabold text-orange-600 uppercase tracking-wider">
                    💎 Jewellery Business Special
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-black">
                    ₹15,000 / Month (Site + Ads)
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-2">
                  "मुझे अपनी ज्वेलरी बिजनेस में More Customers चाहिए"
                </h3>
                <p className="text-xs font-semibold text-slate-600 mb-4">
                  1 Month Complete Jewellery Website + Ad Strategy, High-Income Targeting & Direct VIP WhatsApp Funnel.
                </p>

                <ul className="space-y-2 mb-5">
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Custom Jewellery Website Included (₹15,000/mo Total)</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>4K Reel Ads for Kundan, Gold & Diamond Sets</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Verified Bridal Leads & Showroom Visits</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                {onBookService && (
                  <button
                    type="button"
                    onClick={() =>
                      onBookService('Jewellery Business Monthly Plan (Site + Ads)', {
                        customPriceINR: BOOKING_CONFIG.JEWELLERY_MONTHLY_INR,
                        customPriceGBP: BOOKING_CONFIG.JEWELLERY_MONTHLY_GBP,
                        planSummary: '₹15,000 / month (Jewellery Website + Ads)',
                        includeWebsiteAddon: true,
                      })
                    }
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-black text-slate-950 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 shadow-md transition-all cursor-pointer"
                  >
                    <span>Book Now (₹15,000 / Month)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <a
                  href={`https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Amerjeet! मुझे अपने ज्वेलरी बिज़नेस के लिए 1 Month Full Package (₹15,000 Site + Ads) चाहिए। कृपया प्लान डिटेल्स शेयर करें।')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp: 1 Month Jewellery Plan</span>
                </a>
              </div>
            </div>
          </div>

          {/* Priority Card 2: Bangles Brand Package */}
          <div className="bg-white rounded-3xl border-2 border-stone-200 shadow-xl overflow-hidden hover:border-orange-500 transition-all duration-300 flex flex-col md:flex-row group">
            <div className="h-48 sm:h-56 md:h-auto md:w-5/12 relative shrink-0 bg-stone-100 overflow-hidden">
              <img
                src="https://i.postimg.cc/1zC810zc/image-20261106-103739.jpg"
                alt="सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute top-3 left-3 bg-orange-600 text-white px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                <span>Brand Package</span>
              </div>
            </div>

            <div className="md:w-7/12 p-5 sm:p-6 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-extrabold text-orange-600 uppercase tracking-wider">
                    ✨ Bangles & Ethnic Fashion Brand
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-black">
                    From ₹599 / Week
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-2">
                  "इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो"
                </h3>
                <p className="text-xs font-semibold text-slate-600 mb-4">
                  Turn local bangle shop into a nationwide brand with Click-to-WhatsApp catalog sales.
                </p>

                <ul className="space-y-2 mb-5">
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Rajasthani Lacquer & Bridal Bangle Catalog Ads</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Automated Cash-on-Delivery (COD) Orders</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Pan-India Shopper Audience Targeting</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                {onBookService && (
                  <button
                    type="button"
                    onClick={() =>
                      onBookService('Weekly Starter Ad Plan', {
                        customPriceINR: BOOKING_CONFIG.WEEKLY_PLAN_INR,
                        customPriceGBP: BOOKING_CONFIG.WEEKLY_PLAN_GBP,
                        planSummary: '₹599 / week (Bangles Brand Growth)',
                        includeWebsiteAddon: false,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-black text-slate-950 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 shadow-md transition-all cursor-pointer"
                  >
                    <span>Book Now (From ₹599 / Week)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <a
                  href={`https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Amerjeet! मुझे स्पेशल पैकेज ("सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो") की पूरी डिटेल्स चाहिए।')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Book Bangles Brand Package</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Remaining 2 Grid Offers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredOffers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-3xl border-2 border-stone-200 p-6 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
                  <span className="px-3 py-1 text-[10px] font-black rounded-full bg-orange-100 text-orange-800 border border-orange-300 uppercase tracking-wider">
                    {offer.badge}
                  </span>
                  <span className="px-3 py-1 text-xs font-black rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                    {offer.priceLabel}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-snug mb-1">
                  {offer.title}
                </h3>
                <p className="text-xs font-bold text-slate-500 mb-3">
                  {offer.tagline} · {offer.target}
                </p>

                <ul className="space-y-2 mb-6 border-t border-stone-100 pt-3">
                  {offer.benefits.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                {onBookService && (
                  <button
                    type="button"
                    onClick={() =>
                      onBookService(offer.serviceName, {
                        customPriceINR: offer.priceINR,
                        customPriceGBP: offer.priceGBP,
                        planSummary: offer.priceLabel,
                        includeWebsiteAddon: offer.includesWebsite,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-black text-slate-950 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#C59B27] hover:brightness-105 shadow-md transition-all cursor-pointer"
                  >
                    <span>Book Now ({offer.priceLabel})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <a
                  href={`https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(offer.whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-extrabold text-white bg-slate-900 hover:bg-black shadow-md transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>{offer.buttonText}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Clean White/Navy Guarantee Banner (No Diwali styling) */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Gift className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                Growth Guarantee
              </span>
              <h4 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                Claim 50% OFF Campaign Setup + Custom Ad Creative
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Limited slots available for business bookings in Jhunjhunu, Rajasthan & All India.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Amerjeet! I want to claim the 50% OFF Campaign Setup Offer.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-black text-slate-900 bg-amber-400 hover:bg-amber-300 shadow-xl transition-all hover:scale-105 shrink-0"
          >
            <span>Claim 50% OFF Now</span>
            <ArrowRight className="w-4 h-4 text-slate-900" />
          </a>
        </div>
      </div>
    </section>
  );
};
