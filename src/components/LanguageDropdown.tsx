import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/languages';

interface LanguageDropdownProps {
  currentLang: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  compact?: boolean;
}

export const LanguageDropdown: React.FC<LanguageDropdownProps> = ({
  currentLang,
  onSelectLanguage,
  compact = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number; width: number }>({
    top: 64,
    left: 12,
    width: 256,
  });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  const updatePosition = useCallback(() => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const menuWidth = Math.min(264, window.innerWidth - 24);
    const spaceBelow = window.innerHeight - rect.bottom;
    const estimatedHeight = Math.min(340, window.innerHeight - 96);

    // Align menu right edge to button right edge, clamped safely inside viewport
    let left = rect.right - menuWidth;
    if (left < 12) left = 12;
    if (left + menuWidth > window.innerWidth - 12) {
      left = window.innerWidth - menuWidth - 12;
    }

    let top = rect.bottom + 8;
    if (spaceBelow < estimatedHeight && rect.top > estimatedHeight + 16) {
      top = rect.top - estimatedHeight - 8;
    }

    setMenuPos({ top, left, width: menuWidth });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    const handleScrollOrResize = () => updatePosition();
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        buttonRef.current &&
        !buttonRef.current.contains(target) &&
        menuRef.current &&
        !menuRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, updatePosition]);

  const dropdownMenu = isOpen
    ? createPortal(
        <div
          ref={menuRef}
          role="listbox"
          aria-label="Select Language"
          style={{
            position: 'fixed',
            top: `${menuPos.top}px`,
            left: `${menuPos.left}px`,
            width: `${menuPos.width}px`,
          }}
          className="z-[9999] max-h-[min(340px,calc(100vh-100px))] overflow-y-auto bg-white border border-stone-200 rounded-2xl shadow-2xl py-1.5 divide-y divide-stone-100"
        >
          <div className="sticky top-0 z-10 px-3.5 py-2 text-[11px] font-bold text-slate-600 uppercase tracking-wider bg-stone-50 border-b border-stone-100">
            Choose Language ({SUPPORTED_LANGUAGES.length})
          </div>
          <div className="py-1">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-orange-50 text-orange-700 font-bold'
                      : 'text-slate-800 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base leading-none">{lang.flag}</span>
                    <div className="flex flex-col">
                      <span className="leading-tight font-semibold text-slate-900">
                        {lang.nativeLabel}
                      </span>
                      <span className="text-[10px] text-slate-500">{lang.label}</span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-orange-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select Language"
        className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-full transition-colors cursor-pointer shadow-sm focus-visible:ring-2 focus-visible:ring-black whitespace-nowrap"
      >
        <span className="text-sm" aria-hidden="true">{selectedInfo.flag}</span>
        <Globe className="w-3.5 h-3.5 text-blue-600 hidden min-[380px]:inline-block" />
        <span className="font-semibold text-slate-900 hidden sm:inline">
          {compact ? selectedInfo.code.toUpperCase() : selectedInfo.nativeLabel}
        </span>
        <span className="font-semibold text-slate-900 sm:hidden">
          {selectedInfo.code.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {dropdownMenu}
    </div>
  );
};
