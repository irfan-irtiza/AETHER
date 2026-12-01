import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AnnouncementBar({ onOpenPromoModal }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-black text-white text-xs sm:text-sm py-2.5 px-4 relative flex items-center justify-center font-normal">
      <div className="text-center">
        <span>Sign up and get 20% off to your first order. </span>
        <button
          onClick={onOpenPromoModal}
          className="font-medium underline underline-offset-4 hover:text-neutral-300 transition-colors ml-1 cursor-pointer"
        >
          Sign Up Now
        </button>
      </div>

      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
