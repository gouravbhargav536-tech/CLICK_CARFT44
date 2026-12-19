import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { TranslationSchema, LanguageCode } from '../types';
import { BOOKING_CONFIG } from '../config/bookingConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  t: TranslationSchema;
  currentLang?: LanguageCode;
}

const HERO_VIDEOS = [
  '/assets/aistudio/video__2__177e8b5a.mp4',
  '/assets/aistudio/video__4__198f7ed8.mp4',
];
const HERO_POSTER_SRC = '/assets/hero_glass_poster.jpg';

const ROTATING_WORDS_MAP: Partial<Record<LanguageCode, string[]>> = {
  en: ['Paying Customers', 'Verified Buyers', 'High-ROI Leads', 'Real Revenue'],
  hi: ['Growth', 'बिक्री', 'मुनाफ़ा', 'लीड्स'],
  raj: ['Growth', 'बिक्री', 'मुनाफ़ो', 'फायदो'],
};

export const Hero: React.FC<HeroProps> = ({ t, currentLang = 'en' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [rotatingIndex, setRotatingIndex] = useState(0);

  const activeRotatingWords = ROTATING_WORDS_MAP[currentLang];

  // Reset keyword index smoothly when language changes
  useEffect(() => {
    setRotatingIndex(0);
  }, [currentLang]);

  // Kinetic rotating words timer for headline highlight
  useEffect(() => {
    if (!activeRotatingWords || activeRotatingWords.length <= 1) return;
    const timer = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % activeRotatingWords.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [activeRotatingWords]);

  // Switch seamlessly between both uploaded 3D glass videos on end
  const handleVideoEnded = useCallback((index: number) => {
    const nextIndex = (index + 1) % HERO_VIDEOS.length;
    setActiveVideoIndex(nextIndex);
    const nextVideo = videoRefs.current[nextIndex];
    if (nextVideo) {
      try {
        nextVideo.currentTime = 0;
        const playPromise = nextVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay guard fallback
          });
        }
      } catch {
        // Safe fallback
      }
    }
  }, []);

  // Ensure active video starts playing reliably on mobile & desktop
  useEffect(() => {
    const activeVideo = videoRefs.current[activeVideoIndex];
    if (!activeVideo) return;
    const playPromise = activeVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Mobile power-saver autoplay fallback keeps poster visible cleanly
      });
    }
  }, [activeVideoIndex]);

  // Subtle GPU-only parallax & dynamic speed boost tied to scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastScrollY = window.scrollY;
    let settleTimer: number | undefined;

    const applyScrollTransform = () => {
      const heroEl = sectionRef.current;
      if (!heroEl) return;
      const height = heroEl.offsetHeight || 720;
      const y = Math.min(Math.max(window.scrollY, 0), height);
      const progress = y / height;
      const scale = 1.12 + progress * 0.05;
      const translateY = progress * 28;
      const transformValue = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      videoRefs.current.forEach((vid) => {
        if (vid) vid.style.transform = transformValue;
      });
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;

      const activeVid = videoRefs.current[activeVideoIndex];
      if (delta > 2 && activeVid && activeVid.readyState >= 2) {
        activeVid.playbackRate = Math.min(1.85, 1 + delta * 0.015);
      }

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(applyScrollTransform);

      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        videoRefs.current.forEach((vid) => {
          if (vid) vid.playbackRate = 1;
        });
      }, 160);
    };

    applyScrollTransform();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, [activeVideoIndex]);

  const waHref = `https://wa.me/${BOOKING_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'नमस्ते ClickCraft Team! मुझे अपने बिज़नेस के लिए Meta Ads और डिजिटल मार्केटिंग के बारे में बात करनी है।'
  )}`;

  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('case-studies');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-4.5rem)] w-full flex items-center overflow-hidden bg-[#fffdf9] text-slate-950 border-b border-orange-100/80"
    >
      {/* Background Layer: Seamless Dual-Video Playlist (video__2 + video__4) on BOTH Mobile & Desktop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {HERO_VIDEOS.map((src, idx) => {
          const isActive = activeVideoIndex === idx;
          return (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={src}
              poster={idx === 0 ? HERO_POSTER_SRC : undefined}
              autoPlay={idx === 0}
              muted
              playsInline
              preload={idx === 0 ? 'auto' : 'metadata'}
              onEnded={() => handleVideoEnded(idx)}
              className={`absolute inset-0 w-full h-full object-cover object-right-top origin-top-left will-change-transform transition-opacity duration-700 ${
                isActive ? 'opacity-85 sm:opacity-100' : 'opacity-0'
              }`}
              style={{ transform: 'translate3d(0, 0, 0) scale(1.12)' }}
            />
          );
        })}

        {/* Silky white-to-warm-cream left scrim ensuring crisp text legibility & smooth blend */}
        <div
          className="absolute inset-0 md:block hidden"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,253,249,0.98) 0%, rgba(255,250,243,0.94) 38%, rgba(255,248,238,0.42) 56%, rgba(255,255,255,0) 72%)',
          }}
        />
        <div
          className="absolute inset-0 md:hidden block"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,253,249,0.95) 0%, rgba(255,250,243,0.88) 55%, rgba(255,246,235,0.74) 100%)',
          }}
        />
        {/* Subtle bottom edge blend into pure white next section */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/40 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="max-w-xl lg:max-w-[54%] flex flex-col">
          {/* Quiet unboxed kicker */}
          <p className="text-xs sm:text-[13px] font-bold tracking-wide text-orange-600 mb-4 sm:mb-5">
            ClickCraft Digital Growth Partner · Jhunjhunu &amp; Pan-India
          </p>

          {/* Big Bold Headline with Dynamic Rotating Keyword & clean 15-language support */}
          <h1 className="font-display font-black text-[#0d1633] tracking-tight leading-[1.13] text-[2.25rem] sm:text-5xl md:text-[3.4rem] lg:text-[4rem] text-balance">
            {currentLang === 'en' && activeRotatingWords ? (
              <>
                <span className="block">Stop Wasting Money</span>
                <span className="block mt-1">on Empty Likes.</span>
                <span className="block mt-1">
                  Get{' '}
                  <span className="relative inline-block text-orange-600">
                    <span
                      key={`en-${rotatingIndex}`}
                      className="inline-block animate-fade-in font-black"
                    >
                      {activeRotatingWords[rotatingIndex]}
                    </span>
                  </span>
                </span>
              </>
            ) : currentLang === 'hi' && activeRotatingWords ? (
              <>
                <span className="block">डिजिटल मार्केटिंग से</span>
                <span className="block mt-1">अपना बिज़नेस</span>
                <span className="block mt-1">
                  <span className="relative inline-block italic text-orange-600 pr-1">
                    <span
                      key={`hi-${rotatingIndex}`}
                      className="inline-block animate-fade-in font-black"
                    >
                      {activeRotatingWords[rotatingIndex]}
                    </span>
                  </span>{' '}
                  दें।
                </span>
              </>
            ) : currentLang === 'raj' && activeRotatingWords ? (
              <>
                <span className="block">डिजिटल मार्केटिंग सूं</span>
                <span className="block mt-1">आपणो बिजनेस</span>
                <span className="block mt-1">
                  <span className="relative inline-block italic text-orange-600 pr-1">
                    <span
                      key={`raj-${rotatingIndex}`}
                      className="inline-block animate-fade-in font-black"
                    >
                      {activeRotatingWords[rotatingIndex]}
                    </span>
                  </span>{' '}
                  बढ़ाओ।
                </span>
              </>
            ) : (
              <>
                <span className="block">{t.hero.headlineStart}</span>
                <span className="block mt-1 text-orange-600">{t.hero.headlineHighlight}</span>
                <span className="block mt-1">{t.hero.headlineEnd}</span>
              </>
            )}
          </h1>

          {/* One-Line Promise */}
          <p className="mt-5 sm:mt-6 text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-lg">
            {currentLang === 'hi'
              ? 'SEO, Meta Ads, Social Media और तेज़ वेबसाइट की सही strategy से पाएं ज़्यादा Leads, ज़्यादा Sales और Real Business Growth.'
              : t.hero.subheadline}
          </p>

          {/* Two Primary Action Buttons */}
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp पर बात करें (+91 9376124893)"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-b from-[#25D366] to-[#16a34a] hover:from-[#20c05c] hover:to-[#15803d] text-white text-base sm:text-lg font-extrabold shadow-lg shadow-emerald-600/25 transition-all duration-150 active:scale-[0.98] whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{t.hero.ctaSecondary}</span>
              <ChevronRight className="w-4 h-4 opacity-90" />
            </a>

            <a
              href="#case-studies"
              onClick={handleScrollToWork}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-orange-50 text-slate-900 border border-orange-200 hover:border-orange-400 text-sm sm:text-base font-bold transition-all duration-150 active:scale-[0.98] whitespace-nowrap"
            >
              <span>हमारा काम देखें</span>
              <ArrowRight className="w-4 h-4 text-orange-600" />
            </a>
          </div>

          {/* Crisp Checkmark Trust Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[13px] font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Free Consultation</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Fast Response</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Result-Driven Strategy</span>
            </span>
          </div>

          {/* Bottom Editorial Metrics Strip */}
          <div className="mt-10 sm:mt-14 pt-6 border-t border-orange-200/60 flex flex-wrap items-center gap-x-7 gap-y-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-0.5 text-orange-500" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-orange-500" />
                ))}
              </div>
              <p className="text-xs font-extrabold text-slate-900 leading-tight">
                Trusted Across India
              </p>
              <p className="text-[11px] font-medium text-slate-500 tabular-nums">
                +91 9376124893
              </p>
            </div>

            <div className="h-9 w-px bg-orange-200/80 hidden sm:block" aria-hidden="true" />

            <div>
              <p className="text-xl sm:text-2xl font-display font-black text-[#0d1633] leading-none tabular-nums">
                10x
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1">
                More Leads
              </p>
            </div>

            <div className="h-9 w-px bg-orange-200/80 hidden sm:block" aria-hidden="true" />

            <div>
              <p className="text-xl sm:text-2xl font-display font-black text-[#0d1633] leading-none tabular-nums">
                3x
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1">
                ROI Growth
              </p>
            </div>

            <div className="h-9 w-px bg-orange-200/80 hidden sm:block" aria-hidden="true" />

            <div>
              <p className="text-xl sm:text-2xl font-display font-black text-[#0d1633] leading-none tabular-nums">
                100%
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1">
                Transparent Reporting
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
