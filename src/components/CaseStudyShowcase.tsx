import React, { useState } from 'react';
import { TranslationSchema } from '../types';
import { ArrowUpRight, TrendingUp, Users, Target, ShieldCheck, CheckCircle2, MessageCircle, Eye, X, Award, ExternalLink } from 'lucide-react';

interface CaseStudyShowcaseProps {
  t: TranslationSchema;
}

export interface CaseStudyItem {
  id: string;
  category: 'edtech' | 'jewellery' | 'bangles' | 'ecom';
  categoryLabel: string;
  title: string;
  clientName: string;
  location: string;
  image: string;
  fallbackImage: string;
  metrics: {
    label: string;
    value: string;
  }[];
  summary: string;
  highlights: string[];
  audienceTargeting: string;
  adSpendROI: string;
  whatsappMessage: string;
}

export const CaseStudyShowcase: React.FC<CaseStudyShowcaseProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'edtech' | 'jewellery' | 'bangles'>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyItem | null>(null);

  const caseStudies: CaseStudyItem[] = [
    {
      id: 'coaching-study-edtech',
      category: 'edtech',
      categoryLabel: 'Coaching & EdTech',
      title: 'Study & Teacher Tech Admission Lead Funnel',
      clientName: 'Smart Learning Academy & Tech Institute',
      location: 'Jaipur & Jhunjhunu, Rajasthan',
      image: 'https://i.postimg.cc/HsMWZCX2/gallery-image-20261105-094534-ok-improve-only-study-teacher-tech-studen-t-how-to.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      metrics: [
        { label: 'Student Leads', value: '450+ Enquiries' },
        { label: 'Cost Per Lead', value: '₹18 / Lead' },
        { label: 'Conversion Rate', value: '38.4%' },
      ],
      summary: 'Targeted high-converting Meta Meta Lead Ads for 10th, 12th, NEET & JEE aspirants. Automated Click-to-WhatsApp counseling flow directly connecting parents with teachers.',
      highlights: [
        'Geo-targeted within 30km radius of coaching center + online batches',
        'Video creative featuring actual teacher batch results & test series',
        'Instant WhatsApp auto-responder sending syllabus PDF & demo pass',
        '35% reduction in acquisition cost compared to traditional banner ads'
      ],
      audienceTargeting: 'Parents of Students (Ages 35-52), Class 9-12 Students, Competitive Exam Aspirants in Rajasthan & Delhi-NCR.',
      adSpendROI: '₹15,000 Monthly Ad Budget generated 450+ verified student leads & 82 new admissions.',
      whatsappMessage: 'Hi Amerjeet! I saw your Coaching & Study Ad Case Study. I want student lead ads for my institute.'
    },
    {
      id: 'luxury-jewellery-store',
      category: 'jewellery',
      categoryLabel: 'Luxury Jewellery Store',
      title: '1 Month Full Package: ज्वेलरी में More Customers',
      clientName: 'Royal Marwar & Kundan Jewellery Store',
      location: 'Rajasthan & Pan-India',
      image: 'https://i.postimg.cc/kX4WV50g/image-20261106-104139.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      metrics: [
        { label: 'Return On Ad Spend', value: '5.2x ROAS' },
        { label: 'Monthly Sales', value: '₹12.4 Lakhs' },
        { label: 'Store Visits', value: '8,500+ Visits' },
      ],
      summary: '1 Month Full Growth Package with high-ticket bridal Kundan video reels & Instagram catalog ads targeting high-income households across India and NRI buyers.',
      highlights: [
        'Cinematic 4K reel ads displaying Kundan, Polki & Gold necklace sets',
        '30-Day Full Ad Campaign Management & Pixel CAPI Retargeting',
        'Direct VIP WhatsApp consultation booking for customized bridal sets',
        'Retargeting website visitors with exclusive festive discounts'
      ],
      audienceTargeting: 'Women (Ages 22-48), Newly Engaged Couples, High Household Income, Luxury Shopping Enthusiasts.',
      adSpendROI: '₹40,000 Ad Spend resulted in ₹2,08,000 direct e-commerce sales + 15 in-store bridal purchases.',
      whatsappMessage: 'Hi Amerjeet! मुझे अपनी ज्वेलरी शॉप/स्टोर के लिए 1 Month Full Package (More Customers) चाहिए। कृपया प्लान डिटेल्स शेयर करें।'
    },
    {
      id: 'bangles-handicrafts-store',
      category: 'bangles',
      categoryLabel: 'Bangles & Ethnic Fashion',
      title: 'इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो',
      clientName: 'Craft Bangle Store & Ethnic Wear',
      location: 'Rajasthan, Gujarat & Maharashtra',
      image: 'https://i.postimg.cc/1zC810zc/image-20261106-103739.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      metrics: [
        { label: 'Daily Orders', value: '24+ Orders/Day' },
        { label: 'Customer Acquisition', value: '₹42 / Order' },
        { label: 'WhatsApp Enquiries', value: '3,200+ Chats' },
      ],
      summary: 'Dhanteras & Festive brand package transforming local bangle shops into Pan-India D2C brands with Click-to-WhatsApp catalog sales.',
      highlights: [
        'Carousel ads displaying color matching bangles with festive outfits',
        'Seamless 1-click WhatsApp order placement with Cash-on-Delivery options',
        'Hyper-targeted lookalike audiences of active ethnic fashion shoppers',
        'Repeat customer rate boosted by 28% through automated WhatsApp broadcasts'
      ],
      audienceTargeting: 'Women (Ages 18-50), Festive Shoppers, Ethnic Wear Buyers, Indian Craft Enthusiasts.',
      adSpendROI: '₹12,000 Ad Budget generated 3,200+ WhatsApp conversations & 360+ fulfilled orders.',
      whatsappMessage: 'Hi Amerjeet! मुझे धनतेरस स्पेशल पैकेज ("इस धनतेरस, सिर्फ चूड़ियाँ नहीं - अपना BRAND बेचो") की पूरी डिटेल्स चाहिए।'
    }
  ];

  const filteredStudies = activeTab === 'all'
    ? caseStudies
    : caseStudies.filter(s => s.category === activeTab);

  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/919376124893?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="case-studies" className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Award className="w-4 h-4 text-orange-600" />
              <span>Proven Campaign Results & Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Real Success Results for <span className="text-orange-600 underline decoration-orange-300 underline-offset-4">Coaching, Jewellery & Retail</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Explore how ClickCraft Digital Agency scales Indian businesses with high-converting Meta Ads, lead funnels, and Click-to-WhatsApp campaigns.
            </p>
          </div>

          {/* Tab Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-stone-100 rounded-2xl border border-stone-200 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-700 hover:text-black hover:bg-stone-200/60'
              }`}
            >
              All Campaigns
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('edtech')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'edtech'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-700 hover:text-black hover:bg-stone-200/60'
              }`}
            >
              🎓 Coaching & Study
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jewellery')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'jewellery'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-700 hover:text-black hover:bg-stone-200/60'
              }`}
            >
              💎 Jewellery Store
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bangles')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === 'bangles'
                  ? 'bg-black text-white shadow-md'
                  : 'text-slate-700 hover:text-black hover:bg-stone-200/60'
              }`}
            >
              ✨ Bangles & Apparel
            </button>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className="group bg-white rounded-3xl border border-stone-200 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Image Preview Container */}
              <div className="relative h-48 sm:h-52 md:h-44 lg:h-48 w-full overflow-hidden bg-stone-100">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== study.fallbackImage) {
                      target.src = study.fallbackImage;
                    }
                  }}
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md border border-stone-200 px-3 py-1 rounded-full text-[11px] font-bold text-slate-900 shadow-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                  {study.categoryLabel}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(study)}
                  className="absolute bottom-3 right-3 bg-slate-900/80 hover:bg-black text-white px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
                >
                  <Eye className="w-3.5 h-3.5 text-orange-400" />
                  <span>View Details</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-snug group-hover:text-orange-600 transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1 mb-4 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-orange-500" />
                    <span>{study.clientName} · {study.location}</span>
                  </p>

                  {/* Metrics Badges */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100 mb-4 bg-stone-50/70 rounded-2xl px-3">
                    {study.metrics.map((m, idx) => (
                      <div key={idx} className="flex flex-col text-center">
                        <span className="text-sm font-black text-slate-900 tracking-tight">{m.value}</span>
                        <span className="text-[10px] font-medium text-slate-500 leading-none mt-1">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {study.summary}
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(study)}
                    className="text-xs font-bold text-slate-800 hover:text-orange-600 flex items-center gap-1 transition-colors"
                  >
                    <span>Read Breakdown</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
                  </button>

                  <a
                    href={getWhatsAppLink(study.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-full shadow-sm transition-all hover:scale-105"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>Get Results</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Detailed Case Study Breakdown */}
        {selectedCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white border border-stone-200 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                    {selectedCaseStudy.categoryLabel} Case Study
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    {selectedCaseStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(null)}
                  className="p-2 text-slate-400 hover:text-black rounded-full hover:bg-stone-100 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Full Image */}
                <div className="rounded-2xl overflow-hidden border border-stone-200 max-h-60 sm:max-h-64 lg:max-h-72 bg-stone-100 flex items-center justify-center">
                  <img
                    src={selectedCaseStudy.image}
                    alt={selectedCaseStudy.title}
                    className="w-full h-full object-cover max-h-60 sm:max-h-64 lg:max-h-72"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== selectedCaseStudy.fallbackImage) {
                        target.src = selectedCaseStudy.fallbackImage;
                      }
                    }}
                  />
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-3 gap-3 p-4 bg-orange-50 border border-orange-200 rounded-2xl">
                  {selectedCaseStudy.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-lg sm:text-xl font-black text-orange-600">{m.value}</div>
                      <div className="text-xs font-medium text-slate-700">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-orange-600" />
                    Key Strategy & Execution Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedCaseStudy.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700 bg-stone-50 p-3 rounded-xl border border-stone-200">
                        <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Audience & Ad Spend Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200">
                    <div className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-blue-600" />
                      Target Audience Strategy
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {selectedCaseStudy.audienceTargeting}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200">
                    <div className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      Ad Spend & Budget ROI
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {selectedCaseStudy.adSpendROI}
                    </p>
                  </div>
                </div>

                {/* Direct WhatsApp Call to Action */}
                <div className="p-6 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h5 className="text-base font-bold">Want similar campaign growth for your business?</h5>
                    <p className="text-xs text-slate-300">Speak directly with Amerjeet Kumar (Digital Ads Expert) on WhatsApp.</p>
                  </div>
                  <a
                    href={getWhatsAppLink(selectedCaseStudy.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-black text-slate-900 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full transition-all shrink-0 shadow-lg hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Chat on WhatsApp (+91 9376124893)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
