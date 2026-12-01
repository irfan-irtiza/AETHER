import React from 'react';
import AKLogo from '../brand/AKLogo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 text-neutral-600 text-xs py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-neutral-100">
          <div className="flex items-center gap-4">
            <AKLogo className="w-5 h-5" withText={true} />
            <span className="text-neutral-300">|</span>
            <span className="text-neutral-500 font-normal">Contemporary Editorial Apparel</span>
          </div>

          <div className="flex items-center gap-6 text-neutral-600 font-medium">
            <span className="hover:text-black cursor-pointer transition-colors">Collections</span>
            <span className="hover:text-black cursor-pointer transition-colors">Customer Care</span>
            <span className="hover:text-black cursor-pointer transition-colors">Sustainability</span>
            <span className="hover:text-black cursor-pointer transition-colors">Privacy & Terms</span>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400">
          <div>
            © 2026 AETHER Atelier. All Rights Reserved.
          </div>
          <div className="flex items-center gap-3">
            <span>Free Express Courier on Orders $200+</span>
            <span>•</span>
            <span>Secure 256-Bit Checkout</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
