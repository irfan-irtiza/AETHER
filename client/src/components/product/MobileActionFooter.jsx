import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export default function MobileActionFooter({ product, activeSize, activeColorway, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-obsidian-950/95 backdrop-blur-xl border-t border-hairline p-3 px-4 flex items-center justify-between gap-3 shadow-deep-modal">
      <div className="flex flex-col">
        <span className="text-[10px] font-mono text-alabaster-500 uppercase tracking-widest">
          {activeColorway?.name} • {activeSize || 'SIZE REQUIRED'}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="font-mono font-bold text-lg text-alabaster-100">
            ${product.price}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="font-mono text-xs text-alabaster-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onAddToCart}
        className="px-5 py-3 rounded-full bg-crimson-500 active:bg-crimson-600 text-white font-mono text-xs font-bold tracking-widest uppercase shadow-glow-crimson flex items-center gap-2"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>ADD TO BAG</span>
      </button>
    </div>
  );
}
