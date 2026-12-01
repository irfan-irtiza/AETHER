import React, { useState } from 'react';
import { Star, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

export default function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: "Sarah M.",
      verified: true,
      text: `"I'm blown away by the quality and style of the clothes I received from AETHER. From casual wear to elegant dresses, every piece has exceeded my expectations."`,
    },
    {
      name: "Alex K.",
      verified: true,
      text: `"Finding clothes that align with my personal aesthetic used to be a challenge until I discovered AETHER. The range of options they offer is truly remarkable."`,
    },
    {
      name: "James L.",
      verified: true,
      text: `"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon AETHER. The selection of clothes is not only diverse but also on-point."`,
    },
    {
      name: "Olivia P.",
      verified: true,
      text: `"The attention to detail and craftsmanship in the fabrics is astonishing. It feels like bespoke designer wear at an accessible luxury price."`,
    },
  ];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header with Arrows */}
      <div className="flex items-center justify-between mb-8 sm:mb-10">
        <h2 className="font-integral text-3xl sm:text-5xl font-black text-black uppercase tracking-tight">
          OUR HAPPY CUSTOMERS
        </h2>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
            aria-label="Previous review"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
            aria-label="Next review"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.slice(0, 3).map((r, i) => (
          <div
            key={i}
            className="border border-black/10 rounded-3xl p-6 sm:p-7 space-y-3.5 bg-white shadow-sm"
          >
            {/* 5 Stars */}
            <div className="flex text-[#FFC633]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-[#FFC633]" />
              ))}
            </div>

            {/* Author with verified check */}
            <div className="flex items-center gap-1.5 font-bold text-base text-black">
              <span>{r.name}</span>
              <CheckCircle2 className="w-4 h-4 text-[#01AB31] fill-[#01AB31]/20" />
            </div>

            {/* Review Prose */}
            <p className="text-black/60 text-sm leading-relaxed font-normal">
              {r.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
