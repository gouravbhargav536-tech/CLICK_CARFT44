import React, { useState, useRef, useCallback } from 'react';
import { AlertTriangle, Flame, CheckCircle2, XCircle, MoveHorizontal, Columns, Sliders } from 'lucide-react';
import { TranslationSchema } from '../types';

interface BeforeAfterSliderProps {
  t: TranslationSchema;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ t }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<'slider' | 'cards'>('slider');
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(15, Math.min(85, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div className="w-full select-none">
      {/* Mode Switcher & Legend */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-3 px-1">
        {/* Badges Legend */}
        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="text-rose-700 flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>Ordinary Agency (Before)</span>
          </span>
          <span className="text-emerald-700 flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            <Flame className="w-3.5 h-3.5 text-orange-600" />
            <span>ClickCraft Way (After)</span>
          </span>
        </div>

        {/* View Switcher Controls (Mobile & Desktop) */}
        <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-full border border-stone-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('slider')}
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
        /* ---------------- SLIDER MODE ---------------- */
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          className="relative min-h-[540px] sm:min-h-[480px] rounded-3xl overflow-hidden border-2 border-stone-200 shadow-xl bg-white cursor-ew-resize select-none"
        >
          {/* RIGHT LAYER: CLICKCRAFT PERFORMANCE (AFTER) */}
          <div className="absolute inset-0 p-4 sm:p-7 bg-emerald-50/30 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-emerald-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">
                    <Flame className="w-4 h-4 text-orange-600" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-black text-slate-900 leading-tight">
                    {t.difference.clickcraftWay}
                  </h3>
                </div>
                <span className="px-2.5 py-1 text-[10px] sm:text-xs font-black rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
                  PROVEN GROWTH
                </span>
              </div>

              {/* Items List (Right Aligned on Desktop, Stacked cleanly) */}
              <div className="space-y-2.5 max-w-[340px] sm:max-w-md ml-auto">
                {t.difference.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-end gap-2.5 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white border border-emerald-200 shadow-sm"
                  >
                    <span className="text-[11px] sm:text-xs text-slate-900 font-bold leading-tight text-right">
                      {pt.solution}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Summary */}
            <div className="pt-3 border-t border-emerald-200 flex items-center justify-between text-[11px] sm:text-xs font-black text-emerald-900 bg-emerald-100/60 -mx-4 -mb-4 sm:-mx-7 sm:-mb-7 px-4 py-3">
              <span>🎯 ROI Focused · 4.8x Avg ROAS</span>
              <span>✅ Verified Sales & Leads</span>
            </div>
          </div>

          {/* LEFT LAYER: ORDINARY AGENCY (BEFORE) clipped by sliderPosition */}
          <div
            className="absolute inset-y-0 left-0 p-4 sm:p-7 bg-rose-50/90 border-r-2 border-stone-400 overflow-hidden flex flex-col justify-between"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="w-[300px] min-[400px]:w-[340px] sm:w-[500px]">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-rose-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold shrink-0">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-black text-rose-950 truncate">
                    {t.difference.ordinaryAgency}
                  </h3>
                </div>
                <span className="px-2.5 py-1 text-[10px] sm:text-xs font-black rounded-full bg-rose-200 text-rose-900 border border-rose-300 shrink-0">
                  WASTED SPEND
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-2.5">
                {t.difference.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white border border-rose-200 shadow-sm"
                  >
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="text-[11px] sm:text-xs text-slate-800 font-semibold leading-tight">
                      {pt.problem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Summary */}
            <div className="w-[300px] min-[400px]:w-[340px] sm:w-[500px] pt-3 border-t border-rose-200 text-[11px] sm:text-xs font-bold text-rose-900 bg-rose-100/80 -mx-4 -mb-4 sm:-mx-7 sm:-mb-7 px-4 py-3">
              ❌ Budget burned on empty likes with zero calls.
            </div>
          </div>

          {/* SLIDER DIVIDER LINE & DRAG HANDLE */}
          <div
            className="absolute inset-y-0 w-1 bg-gradient-to-b from-blue-600 via-orange-500 to-amber-500 shadow-lg pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-900 border-2 border-white shadow-2xl flex items-center justify-center text-white pointer-events-auto cursor-ew-resize hover:scale-110 active:scale-95 transition-transform">
              <MoveHorizontal className="w-4 h-4 text-orange-400" />
            </div>
          </div>
        </div>
      ) : (
        /* ---------------- SIDE-BY-SIDE CARDS MODE ---------------- */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Ordinary Agency (Before) */}
          <div className="bg-rose-50/60 border-2 border-rose-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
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
          <div className="bg-emerald-50/60 border-2 border-emerald-300 rounded-3xl p-6 flex flex-col justify-between shadow-md relative overflow-hidden">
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
