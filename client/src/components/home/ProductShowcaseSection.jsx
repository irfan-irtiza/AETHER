import React from 'react';
import ProductCard from '../catalog/ProductCard';

export default function ProductShowcaseSection({
  id,
  title,
  products = [],
  onSelectProduct,
  onViewAll,
}) {
  return (
    <section id={id} className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Centered Heading */}
      <h2 className="font-integral text-3xl sm:text-5xl font-black text-black text-center uppercase tracking-tight mb-8 sm:mb-14">
        {title}
      </h2>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {products.slice(0, 4).map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-10">
        <button
          onClick={onViewAll}
          className="w-full sm:w-auto px-16 py-3.5 rounded-full border border-black/10 hover:border-black bg-white hover:bg-black hover:text-white text-black font-medium text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
        >
          View All
        </button>
      </div>
    </section>
  );
}
