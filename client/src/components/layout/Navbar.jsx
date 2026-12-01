import React, { useState } from 'react';
import AKLogo from '../brand/AKLogo';
import { useCart } from '../../context/CartContext';
import { Menu, Heart, ShoppingBag, User, X } from 'lucide-react';

export default function Navbar({
  activeTab = 'products',
  onSelectTab,
  onOpenWishlist,
  wishlistCount = 0,
}) {
  const { totalItemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: Hamburger + Nav Links */}
          <div className="flex items-center gap-6 sm:gap-8">
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-1 text-black hover:text-neutral-600 cursor-pointer"
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium tracking-wide">
              <a
                href="/"
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    onSelectTab('home');
                  }
                }}
                className={`transition-colors py-1 cursor-pointer no-underline ${
                  activeTab === 'home'
                    ? 'text-black font-semibold border-b-2 border-black'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                Home
              </a>

              <a
                href="?tab=products"
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    onSelectTab('products');
                  }
                }}
                className={`transition-colors py-1 cursor-pointer no-underline ${
                  activeTab === 'products'
                    ? 'text-black font-semibold border-b-2 border-black'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                Collections
              </a>

              <a
                href="?tab=new"
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    onSelectTab('new');
                  }
                }}
                className={`transition-colors py-1 cursor-pointer no-underline ${
                  activeTab === 'new'
                    ? 'text-black font-semibold border-b-2 border-black'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                New
              </a>
            </nav>
          </div>

          {/* Center: Minimalist Geometric Emblem Logo */}
          <a
            href="/"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
                e.preventDefault();
                onSelectTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center justify-center -ml-8 sm:ml-0 no-underline text-inherit cursor-pointer"
          >
            <AKLogo className="w-7 h-7" withText={true} />
          </a>

          {/* Right: Wishlist Heart + Cart Pill + User Profile */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            
            {/* Wishlist Heart Icon Circle */}
            <button
              onClick={onOpenWishlist}
              className="relative w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-black transition-colors cursor-pointer"
              title="Saved Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-black text-black' : 'text-neutral-700'}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Pill Button */}
            <button
              onClick={openCart}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-medium tracking-wide transition-all shadow-xs cursor-pointer"
            >
              <span>Cart</span>
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                {totalItemCount}
              </div>
            </button>

            {/* User Profile Avatar Icon Circle */}
            <button
              className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-neutral-800 transition-colors cursor-pointer"
              title="Account"
            >
              <User className="w-4 h-4" />
            </button>

          </div>

        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-neutral-200 mt-3 space-y-2 animate-fadeIn text-sm">
            <button
              onClick={() => {
                onSelectTab('home');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 px-2 hover:bg-neutral-100 rounded-lg font-medium"
            >
              Home
            </button>
            <button
              onClick={() => {
                onSelectTab('products');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 px-2 hover:bg-neutral-100 rounded-lg"
            >
              Collections & Products
            </button>
            <button
              onClick={() => {
                onSelectTab('new');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 px-2 hover:bg-neutral-100 rounded-lg"
            >
              New Arrivals
            </button>
          </div>
        )}

      </div>
    </header>
  );
}
