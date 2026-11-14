import React from 'react';
import { TranslationSchema } from '../types';
import { DiyaIcon } from './DiyaIcon';
import { Sparkles, ArrowRight, MessageCircle, CheckCircle2, Gift, Zap, ShieldCheck, Crown } from 'lucide-react';

interface DiwaliSpecialSectionProps {
  t: TranslationSchema;
}

export const DiwaliSpecialSection: React.FC<DiwaliSpecialSectionProps> = () => {
  const festOffers = [
    {
      id: 'jewellery-1month-package',
      title: '💎 1 Month Full Package: ज्वेलरी में More Customers',
      tagline: 'मुझे अपनी ज्वेलरी बिजनेस में और ज्यादा ग्राहक चाहिए',
      image: 'https://i.postimg.cc/kX4WV50g/image-20261106-104139.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      badge: '🔥 1 Month Growth Package',
      target: 'Gold, Diamond, Kundan & Silver Retailers',
      benefits: [
        '4K Cinematic Video Reel Ads showcasing Bridal Gold & Kundan',
        '30-Day Full Ad Campaign Management & Pixel Retargeting',
        'Target High-Net-Worth Households & Wedding Families across India & NRI',
        'Direct VIP WhatsApp & Phone Inquiry Routing to your store staff',
      ],
      whatsappMsg: 'Hi Amerjeet! मुझे अपनी ज्वेलरी शॉप/स्टोर के लिए 1 Month Full Package (More Customers) चाहिए। कृपया प्लान डिटेल्स शेयर करें।',
      buttonText: 'Get 1 Month Jewellery Package',
    },
    {
      id: 'dhanteras-bangles-brand',
      title: '✨ "इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो"',
      tagline: 'Transform Local Bangle & Ethnic Shop into Pan-India Brand',
      image: 'https://i.postimg.cc/1zC810zc/image-20261106-103739.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      badge: '🪔 Dhanteras Special Brand Package',
      target: 'Bangles Manufacturers, Saree Stores & Boutiques',
      benefits: [
        'Click-to-WhatsApp Festive Catalog Ads for Lacquer & Bridal Bangles',
        'High-CTR Reel Creative Hooks & Festive Brand Positioning',
        'Cash-on-Delivery (COD) Orders & Automated WhatsApp Customer Funnel',
        'Target Festive Shoppers & Women (Ages 18-50) Across India',
      ],
      whatsappMsg: 'Hi Amerjeet! मुझे धनतेरस स्पेशल पैकेज ("इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो") की पूरी डिटेल्स चाहिए।',
      buttonText: 'Book Dhanteras Brand Package',
    },
    {
      id: 'coaching-admissions-package',
      title: '🎓 Coaching & EdTech Admissions Dhamaka',
      tagline: 'Fill Your Classrooms with Verified Student Leads',
      image: 'https://i.postimg.cc/HsMWZCX2/gallery-image-20261105-094534-ok-improve-only-study-teacher-tech-studen-t-how-to.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      badge: '📚 Student Batch Admissions',
      target: 'Coaching Institutes, Tutors & Tech Schools',
      benefits: [
        'Target 10th, 12th, NEET & JEE Aspirants in 30km radius',
        'Automated WhatsApp Demo Class Booking & Prospectus Delivery',
        '₹15 - ₹20 High-Quality Verified Parent & Student Leads',
        'Dedicated Teacher Reel Hooks & Class Testimonial Campaigns',
      ],
      whatsappMsg: 'Hi Amerjeet! मुझे कोचिंग इंस्टिट्यूट एडमिशन पैकेज की जानकारी चाहिए।',
      buttonText: 'Get Coaching Lead Ads',
    },
    {
      id: 'local-store-sweets-dhamaka',
      title: '🏬 Local Shop, Sweets & Retail Footfall Booster',
      tagline: 'Drive 10x Local Customers to Your Store',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
      fallbackImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
      badge: '🛒 Hyper-Local Store Ads',
      target: 'Sweet Shops, Electronics, Vehicles & Retail Stores',
      benefits: [
        'Hyper-Local 15-30km Radius Meta & Instagram Video Ads',
        'Festive Discount Banners & Offer Announcements',
        'Direct Google Maps Store Directions & Calling Ads',
        'High-Footfall Customer Generation for Dhanteras & Diwali',
      ],
      whatsappMsg: 'Hi Amerjeet! मुझे अपनी लोकल शॉप/स्टोर के लिए दिवाली-धनतेरस विज्ञापन पैकेज चाहिए।',
      buttonText: 'Boost Local Shop Sales',
    },
  ];

  return (
    <section id="diwali-offer" className="py-16 sm:py-24 bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-white border-b border-amber-200 relative overflow-hidden">
      {/* Decorative Floating Diyas Background */}
      <div className="absolute top-6 left-6 opacity-40 pointer-events-none animate-pulse">
        <DiyaIcon size={48} />
      </div>
      <div className="absolute bottom-6 right-6 opacity-40 pointer-events-none animate-pulse">
        <DiyaIcon size={48} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black uppercase tracking-wider mb-4 shadow-md">
            <DiyaIcon size={20} />
            <span>🪔 Shubh Diwali & Dhanteras Special Growth Packages</span>
            <Sparkles className="w-4 h-4 text-amber-200" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            ज्वेलरी, धनतेरस चूड़ियाँ और बिज़नेस <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">Growth Packages</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium">
            1 Month Full Growth Packages engineered to turn browsers into paying buyers. Direct 1-click WhatsApp order integration.
          </p>
        </div>

        {/* Featured 2 Priority Packages (Jewellery & Dhanteras Bangles) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Priority Card 1: Jewellery 1 Month Package */}
          <div className="bg-white rounded-3xl border-2 border-amber-300 shadow-xl overflow-hidden hover:border-orange-500 transition-all duration-300 flex flex-col md:flex-row group">
            <div className="h-48 sm:h-56 md:h-auto md:w-5/12 relative shrink-0 bg-stone-100 overflow-hidden">
              <img
                src="https://i.postimg.cc/kX4WV50g/image-20261106-104139.jpg"
                alt="1 Month Jewellery Growth Package"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" />
                <span>1 Month Package</span>
              </div>
            </div>

            <div className="md:w-7/12 p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-amber-50/40 via-white to-orange-50/30">
              <div>
                <span className="text-xs font-extrabold text-orange-600 uppercase tracking-wider block mb-1">
                  💎 Jewellery Business Special
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-2">
                  "मुझे अपनी ज्वेलरी बिजनेस में More Customers चाहिए"
                </h3>
                <p className="text-xs font-semibold text-slate-600 mb-4">
                  1 Month Complete Ad Strategy, High-Income Targeting & Direct VIP WhatsApp Inquiry Funnel.
                </p>

                <ul className="space-y-2 mb-5">
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>4K Reel Ads for Kundan, Gold & Diamond Sets</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>30-Day Ad Campaign & CAPI Pixel Setup</span>
                  </li>
                  <li className="flex items-start gap-2 text-xs font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Verified Bridal Leads & In-Store Footfall</span>
                  </li>
                </ul>
              </div>

              <a
                href={`https://wa.me/919376124893?text=${encodeURIComponent('Hi Amerjeet! मुझे अपनी ज्वेलरी शॉप/स्टोर के लिए 1 Month Full Package (More Customers) चाहिए। कृपया प्लान डिटेल्स शेयर करें।')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Get 1 Month Jewellery Package</span>
              </a>
            </div>
          </div>

          {/* Priority Card 2: Dhanteras Bangles Brand Package */}
          <div className="bg-white rounded-3xl border-2 border-amber-300 shadow-xl overflow-hidden hover:border-orange-500 transition-all duration-300 flex flex-col md:flex-row group">
            <div className="h-48 sm:h-56 md:h-auto md:w-5/12 relative shrink-0 bg-stone-100 overflow-hidden">
              <img
                src="https://i.postimg.cc/1zC810zc/image-20261106-103739.jpg"
                alt="इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute top-3 left-3 bg-orange-600 text-white px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                <DiyaIcon size={16} />
                <span>Dhanteras Special</span>
              </div>
            </div>

            <div className="md:w-7/12 p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-amber-50/40 via-white to-orange-50/30">
              <div>
                <span className="text-xs font-extrabold text-orange-600 uppercase tracking-wider block mb-1">
                  ✨ Bangles & Ethnic Fashion Brand
                </span>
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
                    <span>Pan-India Festive Shopper Audience Targeting</span>
                  </li>
                </ul>
              </div>

              <a
                href={`https://wa.me/919376124893?text=${encodeURIComponent('Hi Amerjeet! मुझे धनतेरस स्पेशल पैकेज ("इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो") की पूरी डिटेल्स चाहिए।')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Book Dhanteras Brand Package</span>
              </a>
            </div>
          </div>
        </div>

        {/* Remaining 2 Grid Offers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {festOffers.slice(2).map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-3xl border-2 border-stone-200 p-6 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-[10px] font-black rounded-full bg-orange-100 text-orange-800 border border-orange-300 uppercase tracking-wider">
                    {offer.badge}
                  </span>
                  <span className="text-xs font-bold text-slate-500">{offer.target}</span>
                </div>

                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-snug mb-2">
                  {offer.title}
                </h3>
                <p className="text-xs font-semibold text-slate-600 mb-4">
                  {offer.tagline}
                </p>

                <ul className="space-y-2 mb-6 border-t border-stone-100 pt-3">
                  {offer.benefits.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/919376124893?text=${encodeURIComponent(offer.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-extrabold text-white bg-slate-900 hover:bg-black shadow-md transition-all hover:scale-[1.02] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                <span>{offer.buttonText}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-amber-500/40 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center shrink-0">
              <DiyaIcon size={32} />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <Gift className="w-3.5 h-3.5" />
                Diwali & Dhanteras Festival Guarantee
              </span>
              <h4 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                Claim 50% OFF Campaign Setup + Free Diwali Ad Banner
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Offer valid for first 25 business bookings in Jhunjhunu, Rajasthan & All India.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/919376124893?text=Hi%20Amerjeet!%20I%20want%20to%20claim%20the%20Diwali%20Special%2050%25%20OFF%20Offer%20with%20Free%20Banner."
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
