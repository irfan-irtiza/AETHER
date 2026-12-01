import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';

export default function EditorialHero({ onGoToShop, onSearch }) {
  const [activeGender, setActiveGender] = useState('MEN');
  const [searchVal, setSearchVal] = useState('');

  const genderOptions = ['MEN', 'WOMEN', 'KIDS'];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchVal);
  };

  return (
    <section className="bg-[#F8F8F8] border-b border-neutral-200 py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Gender Category Selector & Search Strip (from Slide 2 & Mobile) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-6 text-xs sm:text-sm font-semibold tracking-wider text-neutral-500">
            {genderOptions.map((g) => (
              <button
                key={g}
                onClick={() => setActiveGender(g)}
                className={`py-1 transition-colors cursor-pointer ${
                  activeGender === g ? 'text-black font-extrabold border-b-2 border-black' : 'hover:text-black'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <form onSubmit={handleSearchSubmit} className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-white border border-neutral-200 rounded-full pl-9 pr-4 py-2 text-xs text-black placeholder-neutral-400 outline-none focus:border-black transition-colors"
            />
          </form>
        </div>

        {/* Hero Banner Grid (Matching Slide 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-12 border border-neutral-200 shadow-xs">
          
          {/* Left Text & CTA */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1">
              <h1 className="font-display font-black text-4xl sm:text-6xl text-black uppercase tracking-tight leading-none">
                NEW<br />COLLECTION
              </h1>
              <div className="text-neutral-500 font-mono text-sm tracking-widest pt-2">
                Summer 2026
              </div>
            </div>

            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-sm pt-2">
              Engineered with clean architectural silhouettes, luxury Japanese combed cotton, and relaxed summer proportions.
            </p>

            <div className="pt-4">
              <button
                onClick={onGoToShop}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>Go To Shop</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Dual Editorial Model Photography Frame */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFEFEF] group">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85"
                alt="New Collection Summer Look 01"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFEFEF] group">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=85"
                alt="New Collection Summer Look 02"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
