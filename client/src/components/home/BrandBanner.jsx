import React from 'react';

export default function BrandBanner() {
  const brands = [
    { name: "VERSACE", font: "font-serif tracking-widest text-2xl sm:text-3xl font-bold" },
    { name: "ZARA", font: "font-serif tracking-tighter text-3xl sm:text-4xl font-extrabold" },
    { name: "GUCCI", font: "font-serif tracking-[0.25em] text-2xl sm:text-3xl font-semibold" },
    { name: "PRADA", font: "font-serif tracking-widest text-2xl sm:text-3xl font-bold" },
    { name: "Calvin Klein", font: "font-sans tracking-tight text-xl sm:text-2xl font-light" },
  ];

  return (
    <section id="brands" className="bg-black text-white py-8 sm:py-10 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-8 sm:gap-12 text-center">
          {brands.map((b) => (
            <div
              key={b.name}
              className={`text-white hover:text-neutral-300 transition-colors cursor-pointer px-4 ${b.font}`}
            >
              {b.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
