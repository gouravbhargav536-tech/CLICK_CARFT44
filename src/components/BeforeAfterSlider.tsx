import React, { useState, useRef, useCallback, useEffect } from 'react';
import { AlertTriangle, Flame, CheckCircle2, XCircle, MoveHorizontal, Columns, Sliders } from 'lucide-react';
import { TranslationSchema } from '../types';

interface BeforeAfterSliderProps {
  t: TranslationSchema;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ t }) => {
  const [sliderPosition, setSliderPosition] = useState<number>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 8 : 50
  );
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<'slider' | 'cards'>('slider');
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync default split nicely if viewport crosses mobile/desktop threshold when idle
  useEffect(() => {
    const handleResize = () => {
      if (isDragging) return;
      if (window.innerWidth < 768 && sliderPosition === 50) {
        setSliderPosition(8);
      } else if (window.innerWidth >= 768 && (sliderPosition === 8 || sliderPosition === 92)) {
        setSliderPosition(50);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isDragging, sliderPosition]);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = clientX - rect.left;
    const percent = Math.max(4, Math.min(96, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const transitionClass = isDragging
    ? ''
    : 'transition-[clip-path,left] duration-300 ease-out';

  return (
    <div className="w-full select-none">
      {/* Mode Switcher & Interactive Legend */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-3 px-1">
        {/* Clickable Badges Legend */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setViewMode('slider');
              setSliderPosition(96);
            }}
            className={`flex items-center gap-1.5 border px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              viewMode === 'slider' && sliderPosition > 60
                ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
                : 'text-rose-700 bg-rose-50 border-rose-200 hover:bg-rose-100'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>Ordinary Agency (Before)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode('slider');
              setSliderPosition(4);
            }}
            className={`flex items-center gap-1.5 border px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              viewMode === 'slider' && sliderPosition < 40
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                : 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span>ClickCraft Way (After)</span>
          </button>
        </div>

        {/* View Switcher Controls (Mobile & Desktop) */}
        <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-full border border-stone-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setViewMode('slider');
              setSliderPosition(window.innerWidth < 768 ? 8 : 50);
            }}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
              viewMode === 'slider'
                ? 'bg-black text-white shadow-sm'
                : 'text-slate-600 hover:text-black'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Drag Slider</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
              viewMode === 'cards'
                ? 'bg-black text-white shadow-sm'
                : 'text-slate-600 hover:text-black'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Side-by-Side</span>
          </button>
        </div>
      </div>

      {viewMode === 'slider' ? (
        /* ---------------- SLIDER MODE (100% OPAQUE CLIP-PATH LAYERS) ---------------- */
        <div
          ref={containerRef}
          className="relative grid rounded-3xl overflow-hidden border-2 border-stone-200 shadow-xl bg-white select-none touch-pan-y"
        >
          {/* RIGHT LAYER: CLICKCRAFT PERFORMANCE (AFTER) — 100% Solid Opaque Background */}
          <div
            className={`[grid-area:1/1] p-5 sm:p-8 bg-[#F0FDF4] flex flex-col justify-between ${transitionClass}`}
            style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
          >
            <div className="w-full md:w-[46%] md:ml-auto">
              {/* Header */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-emerald-200">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">
                    <Flame className="w-4 h-4 text-orange-600" />
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 leading-tight truncate">
                    {t.difference.clickcraftWay}
                  </h3>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-emerald-200 text-emerald-900 border border-emerald-300 shrink-0">
                  PROVEN GROWTH
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {t.difference.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-emerald-200 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-900 font-bold leading-snug">
                      {pt.solution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Summary */}
            <div className="mt-5 pt-3 border-t border-emerald-200 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-black text-emerald-900 bg-emerald-100 rounded-2xl px-4 py-2.5 md:w-[46%] md:ml-auto">
              <span>🎯 ROI Focused · 4.8x Avg ROAS</span>
              <span>✅ Verified Leads</span>
            </div>
          </div>

          {/* LEFT LAYER: ORDINARY AGENCY (BEFORE) — 100% Solid Opaque Background */}
          <div
            className={`[grid-area:1/1] p-5 sm:p-8 bg-[#FFF5F5] flex flex-col justify-between ${transitionClass}`}
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <div className="w-full md:w-[46%]">
              {/* Header */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-rose-200">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold shrink-0">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-rose-950 leading-tight truncate">
                    {t.difference.ordinaryAgency}
                  </h3>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-rose-200 text-rose-900 border border-rose-300 shrink-0">
                  WASTED SPEND
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {t.difference.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-rose-200 shadow-sm"
                  >
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-800 font-semibold leading-snug">
                      {pt.problem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Summary */}
            <div className="mt-5 pt-3 border-t border-rose-200 text-[11px] sm:text-xs font-bold text-rose-900 bg-rose-100 rounded-2xl px-4 py-2.5 md:w-[46%]">
              ❌ Budget burned on empty likes with zero accountable calls.
            </div>
          </div>

          {/* SLIDER DIVIDER LINE & DEDICATED DRAG HANDLE */}
          <div
            className={`absolute inset-y-0 z-20 w-1 bg-gradient-to-b from-blue-600 via-orange-500 to-amber-500 shadow-lg pointer-events-none ${transitionClass}`}
            style={{ left: `${sliderPosition}%` }}
          >
            <div
              role="slider"
              aria-label="Compare Ordinary Agency vs ClickCraft Performance"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPosition)}
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setSliderPosition((p) => Math.max(4, p - 8));
                if (e.key === 'ArrowRight') setSliderPosition((p) => Math.min(96, p + 8));
              }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-slate-900 border-2 border-white shadow-2xl flex items-center justify-center text-white pointer-events-auto cursor-ew-resize hover:scale-110 active:scale-95 transition-transform touch-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <MoveHorizontal className="w-4 h-4 text-orange-400" />
            </div>
          </div>
        </div>
      ) : (
        /* ---------------- SIDE-BY-SIDE CARDS MODE ---------------- */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Ordinary Agency (Before) */}
          <div className="bg-[#FFF5F5] border-2 border-rose-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-rose-200">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-rose-950">
                      {t.difference.ordinaryAgency}
                    </h3>
                    <span className="text-[10px] font-bold text-rose-700 uppercase">Typical Low-Quality Agency</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-rose-200 text-rose-900 border border-rose-300">
                  WASTED SPEND
                </span>
              </div>

              <div className="space-y-3">
                {t.difference.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-rose-200 shadow-sm"
                  >
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-800 font-semibold leading-relaxed">
                      {pt.problem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-rose-200 text-xs font-bold text-rose-900 bg-rose-100 p-3 rounded-xl text-center">
              ❌ Result: Budget burned on empty likes & bot clicks with zero revenue.
            </div>
          </div>

          {/* Card 2: ClickCraft Performance (After) */}
          <div className="bg-[#F0FDF4] border-2 border-emerald-300 rounded-3xl p-6 flex flex-col justify-between shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-xl">
              RECOMMENDED
            </div>

            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-emerald-200">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Flame className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">
                      {t.difference.clickcraftWay}
                    </h3>
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Dedicated Growth Partner</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-emerald-200 text-emerald-900 border border-emerald-300">
                  PROVEN GROWTH
                </span>
              </div>

              <div className="space-y-3">
                {t.difference.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-emerald-200 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-900 font-bold leading-relaxed">
                      {pt.solution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-emerald-200 text-xs font-black text-emerald-900 bg-emerald-100 p-3 rounded-xl text-center flex items-center justify-around">
              <span>🎯 4.8x Average ROAS</span>
              <span>✅ Direct WhatsApp Leads</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
