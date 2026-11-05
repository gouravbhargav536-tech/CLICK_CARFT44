import React from 'react';
import { TranslationSchema } from '../types';
import { DiyaIcon } from './DiyaIcon';
import { Sparkles, ArrowRight, MessageCircle, CheckCircle2, Gift, Zap } from 'lucide-react';

interface DiwaliSpecialSectionProps {
  t: TranslationSchema;
}

export const DiwaliSpecialSection: React.FC<DiwaliSpecialSectionProps> = () => {
  const festOffers = [
    {
      title: '💎 Festive Jewellery Sales Package',
      target: 'Gold, Diamond, Kundan & Silver Stores',
      tag: 'Diwali Special 50% OFF',
      benefits: [
        'Cinematic 4K Festive Video Reel Ads',
        'Target High-Net-Worth Festive Buyers',
        'Direct VIP WhatsApp Consultation Setup',
      ],
      whatsappMsg: 'Hi Amerjeet! I want the Diwali Festive Jewellery Ads Package.',
    },
    {
      title: '✨ Bangles, Sarees & Ethnic Fashion Boost',
      target: 'Bangles Stores, Saree Emporiums & Boutiques',
      tag: 'Festive High ROAS',
      benefits: [
        'Click-to-WhatsApp Festive Catalog Ads',
        'Cash-on-Delivery (COD) Order Funnels',
        'Target Festive Shoppers Across India',
      ],
      whatsappMsg: 'Hi Amerjeet! I want the Diwali Bangles & Ethnic Wear Ad Package.',
    },
    {
      title: '🎓 Coaching & EdTech Diwali Admissions',
      target: 'Coaching Centers, Tutors & Schools',
      tag: 'New Batch Dhamaka',
      benefits: [
        'Target 10th, 12th & Competitive Exam Aspirants',
        'Automated WhatsApp Demo Pass & Prospectus',
        '₹15-₹20 High-Quality Verified Student Leads',
      ],
      whatsappMsg: 'Hi Amerjeet! I want the Diwali Coaching Admissions Ad Package.',
    },
    {
      title: '🏬 Local Store & Sweets Footfall Booster',
      target: 'Sweet Shops, Vehicle Dealers & Electronics Stores',
      tag: 'Hyper-Local Dhamaka',
      benefits: [
        '30km Local Radius Meta & Instagram Ads',
        'Festive Offer Banners & Video Reels',
        'Direct Store Directions & Call Ads',
      ],
      whatsappMsg: 'Hi Amerjeet! I want the Diwali Local Store & Sweets Ad Package.',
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
            <span>🪔 Shubh Diwali Special Offers · दीवाली स्पेशल धमाका</span>
            <Sparkles className="w-4 h-4 text-amber-200" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Double Your Sales This Diwali with <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent">Festive Meta Ads</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-700 font-medium">
            Make this festive season your most profitable one! We craft high-converting Diwali ad campaigns for local shops, e-commerce stores, coaching centers, and retail businesses.
          </p>
        </div>

        {/* Festive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {festOffers.map((offer, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-lg hover:shadow-2xl hover:border-orange-500 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-100/50 rounded-full blur-xl group-hover:bg-orange-200/50 transition-colors" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0">
                    <DiyaIcon size={24} />
                  </div>
                  <span className="px-3 py-1 text-[10px] font-black rounded-full bg-orange-100 text-orange-800 border border-orange-300 uppercase tracking-wider">
                    {offer.tag}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-snug group-hover:text-orange-600 transition-colors mb-1">
                  {offer.title}
                </h3>
                <p className="text-xs font-bold text-amber-700 mb-4 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-orange-500" />
                  <span>{offer.target}</span>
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
                href={`https://wa.me/918058165241?text=${encodeURIComponent(offer.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-extrabold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-md transition-all hover:scale-[1.02] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Book Diwali Campaign</span>
              </a>
            </div>
          ))}
        </div>

        {/* Diwali Guarantee Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-amber-500/40 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center shrink-0">
              <DiyaIcon size={32} />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <Gift className="w-3.5 h-3.5" />
                Diwali Dhamaka Guarantee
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
            href="https://wa.me/918058165241?text=Hi%20Amerjeet!%20I%20want%20to%20claim%20the%20Diwali%20Special%2050%25%20OFF%20Offer%20with%20Free%20Banner."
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
