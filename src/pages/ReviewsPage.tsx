import React from 'react';
import { MapPin, Quote, Star } from 'lucide-react';
import { TranslationSchema } from '../types';
import { CustomBookingDetails, BOOKABLE_SERVICES } from '../config/bookingConfig';
import { PageRoute } from '../config/routes';
import { PageShell } from '../components/PageShell';
import { GoogleRatingBadge } from '../components/GoogleRatingBadge';
import { Testimonials3DCarousel } from '../components/Testimonials3DCarousel';

interface ReviewsPageProps {
  t: TranslationSchema;
  onNavigate: (path: PageRoute) => void;
  onBookService: (serviceName?: string, customDetails?: CustomBookingDetails) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ t, onNavigate, onBookService }) => {
  return (
    <PageShell
      currentRoute="/reviews"
      kicker="Verified Client Reviews"
      headline="Hamare Clients Kya Kehte Hain — Asli Feedback & Results"
      subtitle="Jewellery showrooms, coaching institutes, used-car sellers aur astrologers — dekho Rajasthan aur pure India ke business owners ne ClickCraft ke baare mein kya experience share kiya."
      onNavigate={onNavigate}
      onBookService={onBookService}
      bookLabel="Apna Campaign Shuru Karein"
      bookServiceName={BOOKABLE_SERVICES[0].name}
      whatsappMessage="Hi Amerjeet! Maine ClickCraft ke reviews dekhe. Main bhi apne business ke liye ads start karna chahta hoon."
      heroExtra={
        <div className="flex flex-wrap items-center gap-4">
          <GoogleRatingBadge variant="compact" />
          <span className="text-sm font-semibold text-slate-600">
            5-Star Client Trust · Direct WhatsApp Lead Support
          </span>
        </div>
      }
    >
      {/* 3D Interactive Carousel */}
      <section className="py-10 sm:py-14 bg-white border-b border-stone-200/80 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Testimonials3DCarousel t={t} />
        </div>
      </section>

      {/* Clean Grid of All Client Stories */}
      <section className="py-12 sm:py-16 bg-stone-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
              Real Stories
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Saare Client Reviews Ek Jagah
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.testimonials.items.map((item, idx) => (
              <article
                key={`${item.name}-${idx}`}
                className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-stone-200 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5 text-orange-500">
                      {Array.from({ length: item.rating || 5 }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-orange-500" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-orange-200" />
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-medium mb-5">
                    "{item.quote}"
                  </p>

                  {item.metric && (
                    <div className="mb-5 pb-4 border-b border-stone-100 flex items-baseline gap-2">
                      <span className="text-lg font-display font-black text-orange-600 tabular-nums">
                        {item.metric}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {item.metricLabel}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <div className="font-black text-slate-950 text-sm">{item.name}</div>
                  <div className="text-xs font-semibold text-orange-600 mt-0.5">{item.business}</div>
                  {item.location && (
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1.5">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
