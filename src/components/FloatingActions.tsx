import React from 'react';
import { Phone } from 'lucide-react';
import { TranslationSchema } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingActionsProps {
  t: TranslationSchema;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ t }) => {
  return (
    <div className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2 sm:gap-3 pointer-events-none">
      {/* Click to Call Button */}
      <a
        href="tel:+919376124893"
        aria-label={t.floating.callDirect}
        className="pointer-events-auto group flex items-center justify-center sm:gap-2.5 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full bg-white hover:bg-stone-50 text-slate-900 border border-stone-300 shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
      >
        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
          <Phone className="w-4 h-4" />
        </div>
        <span className="hidden sm:inline text-xs font-bold pr-1">
          {t.floating.callDirect}
        </span>
      </a>

      {/* Floating Real WhatsApp Official Button */}
      <a
        href="https://wa.me/919376124893?text=Hello%20ClickCraft%20Digital%20Agency!%20I%20want%20to%20learn%20more%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.chatWhatsApp}
        className="pointer-events-auto group relative flex items-center justify-center sm:gap-2.5 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <div className="relative w-8 h-8 rounded-full bg-white flex items-center justify-center">
          <WhatsAppIcon size={19} colored={true} />
        </div>

        <span className="relative hidden sm:inline text-xs font-black text-white tracking-wide pr-1">
          {t.floating.chatWhatsApp}
        </span>
      </a>
    </div>
  );
};
