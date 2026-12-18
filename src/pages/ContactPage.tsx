import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { TranslationSchema } from '../types';
import { BOOKING_CONFIG, CustomBookingDetails, BOOKABLE_SERVICES } from '../config/bookingConfig';
import { PageRoute } from '../config/routes';
import { PageShell } from '../components/PageShell';
import { LeadForm } from '../components/LeadForm';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ContactPageProps {
  t: TranslationSchema;
  preselectedService: string;
  onNavigate: (path: PageRoute) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  t,
  preselectedService,
  onNavigate,
  onBookService,
}) => {
  const waHref = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Amerjeet! Mujhe ClickCraft services ke baare mein baat karni hai.'
  )}`;

  return (
    <PageShell
      currentRoute="/contact"
      kicker="Direct Contact · Fast Reply"
      headline="Seedha Call, WhatsApp Ya Form Se Connect Karein"
      subtitle="Apne business ka naam aur goal batao — hum 10 minute ke free WhatsApp consultation me sahi plan aur expected budget clear kar denge."
      onNavigate={onNavigate}
      onBookService={onBookService}
      bookLabel="Fast Booking Popup"
      bookServiceName={BOOKABLE_SERVICES[0].name}
      whatsappMessage="Hi Amerjeet! Mujhe ClickCraft se free growth consultation book karna hai."
    >
      {/* Direct Contact Cards */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-emerald-700">
                  Sabse Fast Reply
                </p>
                <p className="text-lg font-black text-slate-950 tabular-nums mt-1">
                  +91 9376124893
                </p>
                <p className="text-xs text-slate-600 mt-1">WhatsApp Chat Open Karein</p>
              </div>
            </a>

            <a
              href="tel:+919376124893"
              className="p-6 rounded-2xl bg-stone-50/70 border border-stone-200 hover:border-orange-300 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-orange-600 text-white flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-orange-600">
                  Direct Call
                </p>
                <p className="text-lg font-black text-slate-950 tabular-nums mt-1">
                  +91 9376124893
                </p>
                <p className="text-xs text-slate-600 mt-1">Seedha Amerjeet ji se baat</p>
              </div>
            </a>

            <a
              href={`mailto:${BOOKING_CONFIG.MY_EMAIL}`}
              className="p-6 rounded-2xl bg-stone-50/70 border border-stone-200 hover:border-orange-300 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Official Email
                </p>
                <p className="text-sm font-black text-slate-950 break-all mt-1">
                  {BOOKING_CONFIG.MY_EMAIL}
                </p>
                <p className="text-xs text-slate-600 mt-1">Proposals & project details</p>
              </div>
            </a>

            <div className="p-6 rounded-2xl bg-stone-50/70 border border-stone-200 flex flex-col justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-orange-600">
                  Office Base
                </p>
                <p className="text-base font-black text-slate-950 mt-1">
                  Jhunjhunu, Rajasthan
                </p>
                <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-orange-600" />
                  <span>Mon–Sun · 9 AM – 9 PM IST</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-orange-50/80 border border-orange-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-800">
              Instant slot aur exact price calculate karke book karna hai?
            </p>
            <button
              type="button"
              onClick={() => onBookService(BOOKABLE_SERVICES[0].name)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-orange-600 hover:bg-black text-white text-xs font-black transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Open /booking Form</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Embedded Working Lead Form */}
      <LeadForm t={t} preselectedService={preselectedService} />
    </PageShell>
  );
};
