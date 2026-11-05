import React from 'react';

interface DiyaIconProps {
  className?: string;
  size?: number;
}

export const DiyaIcon: React.FC<DiyaIconProps> = ({ className = '', size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-label="Diwali Diya Lamp"
    >
      {/* Flame Outer Glow */}
      <circle cx="18" cy="11" r="7" fill="#FF9900" fillOpacity="0.35" className="animate-pulse" />
      
      {/* Flame Main Body */}
      <path
        d="M18 4C18 4 13.5 10 13.5 13.5C13.5 16 15.5 18 18 18C20.5 18 22.5 16 22.5 13.5C22.5 10 18 4 18 4Z"
        fill="url(#flameGrad)"
      />

      {/* Flame Inner Gold Core */}
      <path
        d="M18 8C18 8 15.5 11.5 15.5 13.5C15.5 14.8 16.6 15.8 18 15.8C19.4 15.8 20.5 14.8 20.5 13.5C20.5 11.5 18 8 18 8Z"
        fill="#FFE600"
      />

      {/* Traditional Clay Diya Base */}
      <path
        d="M6 20C6 20 8 30 18 30C28 30 30 20 30 20H6Z"
        fill="url(#diyaBaseGrad)"
        stroke="#9A3412"
        strokeWidth="1.2"
      />

      {/* Diya Rim Highlight */}
      <ellipse cx="18" cy="20" rx="12" ry="2.5" fill="#EA580C" stroke="#D97706" strokeWidth="1" />

      {/* Decorative Gold Dots on Rim */}
      <circle cx="10" cy="20" r="0.9" fill="#FEF08A" />
      <circle cx="14" cy="21" r="0.9" fill="#FEF08A" />
      <circle cx="18" cy="21.2" r="1.1" fill="#FEF08A" />
      <circle cx="22" cy="21" r="0.9" fill="#FEF08A" />
      <circle cx="26" cy="20" r="0.9" fill="#FEF08A" />

      {/* Gradients */}
      <defs>
        <linearGradient id="flameGrad" x1="18" y1="4" x2="18" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF4500" />
          <stop offset="0.6" stopColor="#FF8C00" />
          <stop offset="1" stopColor="#FFD700" />
        </linearGradient>

        <linearGradient id="diyaBaseGrad" x1="18" y1="20" x2="18" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C2410C" />
          <stop offset="1" stopColor="#7C2D12" />
        </linearGradient>
      </defs>
    </svg>
  );
};
