import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products = [],
  isLoading = false,
  onSelectProduct,
  wishlist = [],
  onToggleWishlist,
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="aspect-[3/4] bg-neutral-100 rounded-xl" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-24 text-center space-y-2 bg-neutral-50 rounded-2xl border border-neutral-200 p-8">
        <h4 className="font-semibold text-sm text-neutral-800">
          No silhouettes found
        </h4>
        <p className="text-xs text-neutral-500">
          Try clearing your active filters or search parameters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onSelectProduct={onSelectProduct}
          isWishlisted={wishlist.includes(p.id)}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
}
