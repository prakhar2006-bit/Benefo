import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'md', variant = 'default', showTagline = false }) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-2xl md:text-3xl'
  };

  const orbSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  return (
    <Link to="/" className="flex items-center gap-2.5 group select-none">
      {/* Visual Identity Symbol — Terracotta-to-Saffron Sticker Emblem with Waveform & Marigold Accent */}
      <div
        className={`relative ${orbSizes[size]} rounded-xl border-[2.5px] border-[#2B1A12] shadow-[3px_3px_0_#2B1A12] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[2px_2px_0_#2B1A12] transition-all duration-200 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8742A] via-[#E8524A] to-[#F5B82E]`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 relative z-10"
          aria-hidden="true"
        >
          {/* Voice waveform bars in deep brown & cream */}
          <rect x="4.5" y="13" width="3.5" height="10" rx="1.75" fill="#F4EBE1" stroke="#2B1A12" strokeWidth="1.2" />
          <rect x="10.5" y="8" width="3.5" height="20" rx="1.75" fill="#2B1A12" />
          <rect x="16.25" y="5" width="3.5" height="26" rx="1.75" fill="#F4EBE1" stroke="#2B1A12" strokeWidth="1.2" />
          <rect x="22" y="10" width="3.5" height="16" rx="1.75" fill="#2B1A12" />
          <rect x="28" y="14" width="3.5" height="8" rx="1.75" fill="#F4EBE1" stroke="#2B1A12" strokeWidth="1.2" />
          {/* Tiny marigold petal dot */}
          <circle cx="30" cy="6.5" r="2.2" fill="#F5B82E" stroke="#2B1A12" strokeWidth="1.1" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`font-extrabold tracking-tight text-[#2B1A12] font-display ${sizeClasses[size]}`}>
            BENE<span className="text-[#E8742A]">FO</span>
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F5B82E] text-[#2B1A12] border-2 border-[#2B1A12] shadow-[1.5px_1.5px_0_#2B1A12] hidden sm:inline-block">
            AI
          </span>
        </div>
        {showTagline && (
          <span className="text-[11px] text-[#2B1A12]/75 font-semibold tracking-normal -mt-0.5">
            Voice-First Citizen Benefits
          </span>
        )}
      </div>
    </Link>
  );
}
