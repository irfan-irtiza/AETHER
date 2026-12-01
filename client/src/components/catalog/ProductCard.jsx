import React from 'react';
import { Heart } from 'lucide-react';
import logoImg from '../../assets/logo-512.png';

export default function ProductCard({ product, onSelectProduct, isWishlisted = false, onToggleWishlist }) {
  const heroImage = product.colorways?.[0]?.angles?.[0]?.url || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80';

  const handleClick = (e) => {
    // If left-click without keyboard modifiers (Ctrl, Cmd, Shift), open modal smoothly
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      onSelectProduct(product.id);
    }
  };

  return (
    <a
      href={`?product=${encodeURIComponent(product.id)}`}
      onClick={handleClick}
      className="group cursor-pointer space-y-2.5 select-none block text-inherit no-underline"
    >
      {/* Tall Editorial Image Container */}
      <div className="relative aspect-[3/4] w-full rounded-xl bg-[#F5F5F5] overflow-hidden flex items-center justify-center">
        <img
          src={heroImage}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (onToggleWishlist) onToggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-xs flex items-center justify-center text-neutral-800 transition-colors shadow-xs cursor-pointer z-10"
          title="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-black text-black' : 'text-neutral-700'}`} />
        </button>

        {/* Quick View Pill */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
          <span className="text-[11px] font-medium text-white bg-black/80 px-3 py-1 rounded-full backdrop-blur-xs">
            Quick View
          </span>
        </div>
      </div>

      {/* Meta Information */}
      <div className="space-y-0.5">
        <div className="text-[11px] text-neutral-400 font-normal lowercase tracking-wide flex items-center gap-1.5">
          <img src={logoImg} alt="" className="w-2.5 h-2.5 rounded-2xs opacity-75 inline" />
          <span>{product.category === 'tops' ? 'cotton t-shirt' : product.category === 'bottoms' ? 'stretch denim' : `${product.category} collection`}</span>
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-semibold text-xs sm:text-sm text-neutral-900 group-hover:text-black line-clamp-1">
            {product.name}
          </h4>
          <span className="font-semibold text-xs sm:text-sm text-neutral-900 shrink-0 font-mono">
            $ {product.price}
          </span>
        </div>
      </div>

    </a>
  );
}
