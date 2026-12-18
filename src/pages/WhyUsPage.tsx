import React from 'react';
import { Check, X, ShieldCheck } from 'lucide-react';
import { TranslationSchema } from '../types';
import { CustomBookingDetails, BOOKABLE_SERVICES } from '../config/bookingConfig';
import { PageRoute } from '../config/routes';
import { PageShell } from '../components/PageShell';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

interface WhyUsPageProps {
  t: TranslationSchema;
  onNavigate: (path: PageRoute) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

const COMPARISON_ROWS = [
  {
    feature: 'Ad Setup',
    traditional: 'Seedha "Boost Post" dabakar random likes aur zero leads',
    clickcraft: 'Proper Meta Ads Manager + WhatsApp / Call funnel setup',
  },
  {
    feature: 'Starting Budget & Plan',
    traditional: 'Lamba 3-6 month contract aur ₹25,000+ monthly retainer',
    clickcraft: 'Sirf ₹599/week ya ₹566/2-day pack se flexible start',
  },
  {
    feature: 'Reporting Language',
    traditional: 'Confusing English charts jisme asli customer ka pata nahi',
    clickcraft: 'Simple Hindi-English summary: kitna laga, kitni enquiries aayi',
  },
  {
    feature: 'Direct Contact',
    traditional: 'Junior executives aur ticket system me phasna',
    clickcraft: 'Seedha Founder Amerjeet Kumar se WhatsApp / Call par baat',
  },
  {
    feature: 'Website & Tracking',
    traditional: 'Heavy slow site ya ₹20,000+ extra website charges',
    clickcraft: 'Fast mobile-first site add-on ₹5,000 me (ya plans me included)',
  },
];

const TRUST_PILLARS = [
  {
    title: 'Zero Fake Promises',
    text: 'Jo results realistic hain wahi batate hain. Data dekh kar campaign ko weekly improve karte hain.',
  },
  {
    title: 'Local & Pan-India Samajh',
    text: 'Jhunjhunu, Sikar, Jaipur se lekar pure India aur NRI market tak — customer psychology ke hisaab se copy likhte hain.',
  },
  {
    title: 'Flexible Weekly Ya Monthly',
    text: 'Bina kisi risk ke 1 hafte se test karo. Jab customers aur profit dikhe, tab hi aage scale karo.',
  },
];

export const WhyUsPage: React.FC<WhyUsPageProps> = ({ t, onNavigate, onBookService }) => {
  return (
    <PageShell
      currentRoute="/why-us"
      kicker="Why Choose ClickCraft"
      headline="Normal Agency Aur ClickCraft Mein Asli Farak Dekho"
      subtitle="Hum sirf views ya likes nahi bechte. Hamara focus seedha ek cheez par hai: aapke business ke liye saste aur genuine WhatsApp customers lana."
      onNavigate={onNavigate}
      onBookService={onBookService}
      bookLabel="Start ₹599/Week Plan"
      bookServiceName={BOOKABLE_SERVICES[0].name}
      whatsappMessage="Hi Amerjeet! Mujhe samajhna hai ki ClickCraft mere business ke liye doosri agencies se behtar kaise kaam karega."
    >
      {/* Interactive Before/After Comparison Slider */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Visual Comparison
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Slider ghumakar khud dekho farak
            </h2>
          </div>
          <BeforeAfterSlider t={t} />
        </div>
      </section>

      {/* Clear Side-by-Side Hinglish Table */}
      <section className="py-12 sm:py-16 bg-stone-50/70 border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Saaf Comparison
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Traditional Agency vs. ClickCraft
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50">
                  <th className="py-4 px-6 text-xs font-black uppercase tracking-wider text-slate-500">
                    Point
                  </th>
                  <th className="py-4 px-6 text-xs font-black uppercase tracking-wider text-slate-600">
                    Traditional Agency
                  </th>
                  <th className="py-4 px-6 text-xs font-black uppercase tracking-wider text-orange-600">
                    ClickCraft Approach
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-6 font-black text-slate-950 whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      <div className="flex items-start gap-2.5">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-900 font-semibold bg-orange-50/40">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <span>{row.clickcraft}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3 Honest Trust Pillars */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRUST_PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-stone-50/70 border border-stone-200"
              >
                <ShieldCheck className="w-6 h-6 text-orange-600 mb-4" />
                <h3 className="text-lg font-display font-black text-slate-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
