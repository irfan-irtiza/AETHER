import React from 'react';

export default function Hero({ onShopNow }) {
  return (
    <section className="bg-[#F2F0F1] relative overflow-hidden pt-10 sm:pt-16 pb-12 sm:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Content (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10">
            <h1 className="font-integral text-4xl sm:text-6xl xl:text-7xl font-black text-black leading-[1.05] tracking-tight">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>

            <p className="text-black/60 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>

            <div>
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto px-12 py-4 rounded-full bg-black hover:bg-neutral-800 text-white font-medium text-sm sm:text-base transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                Shop Now
              </button>
            </div>

            {/* Metrics Counter Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 sm:pt-6 border-t border-black/10 max-w-lg">
              <div>
                <div className="font-integral text-2xl sm:text-4xl font-extrabold text-black">
                  200+
                </div>
                <div className="text-black/60 text-xs sm:text-sm mt-0.5">
                  International Brands
                </div>
              </div>

              <div className="border-x border-black/10 px-3 sm:px-6">
                <div className="font-integral text-2xl sm:text-4xl font-extrabold text-black">
                  2,000+
                </div>
                <div className="text-black/60 text-xs sm:text-sm mt-0.5">
                  High-Quality Products
                </div>
              </div>

              <div>
                <div className="font-integral text-2xl sm:text-4xl font-extrabold text-black">
                  30,000+
                </div>
                <div className="text-black/60 text-xs sm:text-sm mt-0.5">
                  Happy Customers
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Image Frame with 4-pointed Sparkle Stars (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center items-end mt-4 lg:mt-0">
            
            {/* Large 4-Point Star Graphic (Top Right) */}
            <div className="absolute top-4 sm:top-10 right-4 sm:right-6 z-20 animate-pulse">
              <svg width="84" height="84" viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M52 0C52 28.7188 75.2812 52 104 52C75.2812 52 52 75.2812 52 104C52 75.2812 28.7188 52 0 52C28.7188 52 52 28.7188 52 0Z" fill="black"/>
              </svg>
            </div>

            {/* Small 4-Point Star Graphic (Mid Left) */}
            <div className="absolute top-1/2 left-2 sm:-left-4 z-20">
              <svg width="48" height="48" viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M52 0C52 28.7188 75.2812 52 104 52C75.2812 52 52 75.2812 52 104C52 75.2812 28.7188 52 0 52C28.7188 52 52 28.7188 52 0Z" fill="black"/>
              </svg>
            </div>

            {/* Model Photography Matching Figma Composition */}
            <div className="relative w-full max-w-md lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"
                alt="AETHER Streetwear Models"
                className="w-full object-cover object-top h-[460px] sm:h-[580px] rounded-t-3xl"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
