import React from 'react';
import logoBadgeImg from '../../assets/logo-512.png';
import logoBlackImg from '../../assets/logo-transparent.png';

/**
 * Official AETHER Brand Emblem & Monogram
 * Architectural Haute Couture Æ Ligature with kinetic precision chamfers
 * and micro-crimson accent.
 */
export default function AKLogo({
  className = "w-8 h-8",
  withText = true,
  textColor = "text-black",
  variant = "badge", // 'badge' | 'transparent'
}) {
  const isTransparent = variant === 'transparent';
  const logoSrc = isTransparent ? logoBlackImg : logoBadgeImg;

  return (
    <div className="flex items-center gap-2.5 select-none cursor-pointer group">
      {/* Luxury Architectural Æ Monogram Emblem */}
      <div
        className={`relative rounded-xl overflow-hidden flex items-center justify-center transition-all duration-300 group-hover:scale-105 shrink-0 ${
          isTransparent
            ? 'bg-transparent'
            : 'bg-[#0A0A0C] border border-white/10 shadow-sm group-hover:shadow-[0_0_20px_rgba(255,59,48,0.35)]'
        } ${className}`}
      >
        <img
          src={logoSrc}
          alt="AETHER Emblem"
          draggable="false"
          className="w-full h-full object-contain p-1 select-none"
        />
      </div>

      {withText && (
        <span
          className={`font-display font-extrabold text-lg sm:text-xl tracking-[0.25em] uppercase transition-colors ${textColor}`}
        >
          AETHER
        </span>
      )}
    </div>
  );
}
