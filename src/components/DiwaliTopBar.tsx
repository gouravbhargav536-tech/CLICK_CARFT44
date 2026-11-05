import React, { useState } from 'react';
import { DiyaIcon } from './DiyaIcon';
import { Sparkles, X, ArrowRight } from 'lucide-react';

export const DiwaliTopBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-700 text-white py-2 px-3 relative z-50 shadow-md border-b border-amber-500/50">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm font-bold gap-2">
        {/* Left Diwali Diya Icon & Sparkles */}
        <div className="flex items-center gap-2 shrink-0">
          <DiyaIcon size={22} className="animate-bounce" />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[10px] uppercase font-black tracking-wider">
            Festival Offer
          </span>
        </div>

        {/* Center Festive Message */}
        <div className="flex-1 text-center flex items-center justify-center gap-2 truncate">
          <span className="truncate">
            🪔 <span className="font-extrabold text-amber-200">Shubh Diwali Festival Sales Dhamaka!</span> Get <span className="text-amber-300 underline font-black">50% OFF</span> Meta Ads Setup
          </span>
          <a
            href="https://wa.me/918058165241?text=Hi%20Amerjeet!%20I%20want%20to%20claim%20the%20Diwali%20Special%2050%25%20OFF%20Ad%20Setup%20Offer."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 bg-white text-orange-700 hover:bg-amber-100 px-3 py-1 rounded-full text-xs font-black shadow-sm transition-all hover:scale-105 shrink-0"
          >
            <span>Claim Diwali Offer</span>
            <ArrowRight className="w-3 h-3 text-orange-600" />
          </a>
        </div>

        {/* Right Diya & Close Button */}
        <div className="flex items-center gap-2 shrink-0">
          <DiyaIcon size={20} className="hidden min-[450px]:inline-block" />
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close Diwali banner"
            className="p-1 hover:bg-black/20 rounded-full transition-colors text-amber-100 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
