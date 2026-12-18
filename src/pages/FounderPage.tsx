import React from 'react';
import { Phone, Mail, CheckCircle2, MapPin, Instagram, Facebook } from 'lucide-react';
import founderImg from '../assets/images/founder_amerjeet_kumar_1791314652023.jpg';
import { BOOKING_CONFIG, CustomBookingDetails, BOOKABLE_SERVICES } from '../config/bookingConfig';
import { PageRoute } from '../config/routes';
import { PageShell } from '../components/PageShell';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface FounderPageProps {
  onNavigate: (path: PageRoute) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

const EXPERTISE_LIST = [
  'Facebook & Instagram Meta Ads Strategy (Click-to-WhatsApp & Lead Funnels)',
  'Used Car Selling Local Radius Campaigns (Zero Brokerage)',
  'Meta Policy-Safe Astrology & Numerology Consultation Funnels',
  'High-Speed Mobile-First Landing Pages & Conversion Tracking',
  'Jewellery Showroom & Coaching Institute Monthly Growth Plans',
  'Simple Hindi-English Weekly ROI & Cost-Per-Lead Optimization',
];

export const FounderPage: React.FC<FounderPageProps> = ({ onNavigate, onBookService }) => {
  const waHref = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Amerjeet ji! Mujhe seedha aapse apne business growth campaign ke baare mein baat karni hai.'
  )}`;

  return (
    <PageShell
      currentRoute="/founder"
      kicker="Meet The Founder"
      headline="Amerjeet Kumar — Founder, ClickCraft Digital Agency"
      subtitle="Jhunjhunu, Rajasthan se direct 1-on-1 Meta Ads & performance marketing guidance — jahan har client ke account par personal dhyan diya jata hai."
      onNavigate={onNavigate}
      onBookService={onBookService}
      bookLabel="Amerjeet Ji Se Slot Book Karein"
      bookServiceName={BOOKABLE_SERVICES[0].name}
      whatsappMessage="Namaste Amerjeet ji! Mujhe apne business ke liye ads aur website strategy discuss karni hai."
    >
      {/* Founder Spotlight */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-stone-200 bg-orange-50 shadow-sm aspect-[4/5] max-w-md mx-auto">
              <img
                src={founderImg}
                alt="Amerjeet Kumar — Founder of ClickCraft Digital Agency"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Jhunjhunu, Rajasthan · India</span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
                Amerjeet Kumar
              </h2>
              <p className="text-sm sm:text-base font-bold text-orange-600 mt-1">
                Performance Marketing Strategist & Founder, ClickCraft
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              <p>
                "Mera vishwas hai ki digital marketing complicated ya mehngi nahi honi chahiye.
                Chahe aap ek jewellery showroom chalate hon, coaching class, apni purani car bech
                rahe hon ya astrology consultation dete hon — sahi ad aur sahi audience se aapko
                rozana genuine customers mil sakte hain."
              </p>
              <p>
                "ClickCraft mein aapko kisi call-center executive se baat nahi karni padti. Har
                WhatsApp message, ad campaign aur weekly report mere direct supervision mein chalta
                hai taaki aapka har ek rupiya sahi jagah lage."
              </p>
            </div>

            {/* Direct Connect Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-black transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span className="tabular-nums">+91 9376124893</span>
              </a>
              <a
                href="tel:+919376124893"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-900 text-sm font-bold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-orange-600" />
                <span>Call Direct</span>
              </a>
              <a
                href={`mailto:${BOOKING_CONFIG.MY_EMAIL}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-stone-300 hover:border-orange-400 text-slate-900 text-sm font-bold transition-colors"
              >
                <Mail className="w-4 h-4 text-orange-600" />
                <span className="break-all">{BOOKING_CONFIG.MY_EMAIL}</span>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2 text-xs font-bold text-slate-600">
              <span>Follow:</span>
              <a
                href="https://www.instagram.com/alwaysclickcraft/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 hover:text-orange-600 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-600" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61584517962364"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 hover:text-orange-600 transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 text-blue-600" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Expertise */}
      <section className="py-12 sm:py-16 bg-stone-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Core Expertise
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Kin Areas Mein Amerjeet Ji Aapki Help Karte Hain
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPERTISE_LIST.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-5 rounded-2xl bg-white border border-stone-200"
              >
                <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
