import React from 'react';
import { Target, Handshake, TrendingUp, MapPin } from 'lucide-react';
import agencyHeroImg from '../assets/images/agency_hero_visual_1791314665991.jpg';
import { CustomBookingDetails, BOOKABLE_SERVICES } from '../config/bookingConfig';
import { PageRoute } from '../config/routes';
import { PageShell } from '../components/PageShell';

interface AboutPageProps {
  onNavigate: (path: PageRoute) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

const CORE_VALUES = [
  {
    icon: Target,
    title: 'Results First Approach',
    text: 'Likes ya views se zyada zaroori hai ki aapke phone par asli buyer ki call aur WhatsApp message aaye.',
  },
  {
    icon: Handshake,
    title: 'Simple Aur Honest Baat',
    text: 'Bina bade technical words ke simple Hindi-English mein har budget, cost aur report samjhate hain.',
  },
  {
    icon: TrendingUp,
    title: 'Chhote Business Ki Speed',
    text: 'Local dukaan, showroom, coaching class ya astrologer — sab ₹599/week se start karke dheere-dheere scale kar sakte hain.',
  },
];

const WORK_STEPS = [
  {
    num: '01',
    title: 'Free 10-Min Discussion',
    text: 'WhatsApp par aapka product, city aur target customer samajhte hain.',
  },
  {
    num: '02',
    title: 'Simple Offer & Ad Setup',
    text: 'Policy-safe ad copy, poster/creative aur exact area targeting set karte hain.',
  },
  {
    num: '03',
    title: 'Direct WhatsApp Leads',
    text: 'Campaign live hote hi interested customers seedha aapko contact karte hain.',
  },
  {
    num: '04',
    title: 'Weekly Check & Growth',
    text: 'Weak ads band karke winning ads ko boost karte hain taaki aapka profit badhe.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onBookService }) => {
  return (
    <PageShell
      currentRoute="/about"
      kicker="About ClickCraft Digital Agency"
      headline="Jhunjhunu Se Pure India Tak — Local Businesses Ko Digital Growth Dene Ka Mission"
      subtitle="ClickCraft ki shuruat ek simple soch se hui thi: har chhote aur medium business owner ko bina ₹50,000 agency retainer diye genuine Meta Ads customers milne chahiye."
      onNavigate={onNavigate}
      onBookService={onBookService}
      bookLabel="Free Strategy Call Book Karein"
      bookServiceName={BOOKABLE_SERVICES[0].name}
      whatsappMessage="Hi Amerjeet! Main ClickCraft ke baare mein aur jaanna chahta hoon. Mere business ke liye kya best rahega?"
    >
      {/* Story & Visual */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-orange-600">
              <MapPin className="w-3.5 h-3.5" />
              <span>Jhunjhunu, Rajasthan Roots</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 leading-tight">
              Desi Market Ki Samajh + Modern Meta Ads Strategy
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Bahut se business owners "Boost Post" dabakar apna paisa gawa dete hain ya badi
              agencies ke mehenge monthly contracts mein phas jaate hain. ClickCraft is problem ka
              practical solution hai.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Hum Rajasthan aur Pan-India ke Jewellery showrooms, Coaching institutes, Used-car
              sellers, Astrologers aur Numerologists ke saath direct WhatsApp-based ad funnels
              chalate hain — taaki har ₹1 ka hisaab clear rahe.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200">
              <div>
                <div className="text-2xl font-display font-black text-orange-600 tabular-nums">
                  ₹599
                </div>
                <div className="text-xs font-semibold text-slate-500 mt-1">Starting / week</div>
              </div>
              <div>
                <div className="text-2xl font-display font-black text-slate-950 tabular-nums">
                  ₹566
                </div>
                <div className="text-xs font-semibold text-slate-500 mt-1">Astro 2-day pack</div>
              </div>
              <div>
                <div className="text-2xl font-display font-black text-slate-950 tabular-nums">
                  1-on-1
                </div>
                <div className="text-xs font-semibold text-slate-500 mt-1">Founder Support</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-stone-200 bg-stone-50 shadow-sm aspect-[4/3]">
              <img
                src={agencyHeroImg}
                alt="ClickCraft Digital Agency strategy workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-16 bg-stone-50/70 border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Hamare Siddhant
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Hum Kis Tarah Kaam Karte Hain
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-6 rounded-2xl bg-white border border-stone-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-black text-slate-950 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Simple Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Shuru Karna Bahut Aasaan Hai
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORK_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-stone-50/70 border border-stone-200"
              >
                <div className="text-2xl font-display font-black text-orange-600 tabular-nums mb-3">
                  {step.num}
                </div>
                <h3 className="text-base font-black text-slate-950 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
