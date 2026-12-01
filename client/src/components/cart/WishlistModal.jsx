import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function WishlistModal({
  isOpen,
  onClose,
  wishlistIds = [],
  allProducts = [],
  onRemoveFromWishlist,
  onSelectProduct,
}) {
  const { addToCart } = useCart();
  if (!isOpen) return null;

  const wishlistedItems = allProducts.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between h-full z-10">
          
          {/* Header */}
          <div className="p-5 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 fill-black text-black" />
              <h3 className="font-bold text-sm text-neutral-900 uppercase tracking-wider">
                Saved Wishlist ({wishlistedItems.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {wishlistedItems.length > 0 ? (
              wishlistedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 bg-white"
                >
                  <div
                    onClick={() => {
                      onSelectProduct(item.id);
                      onClose();
                    }}
                    className="flex items-center gap-3 cursor-pointer min-w-0"
                  >
                    <img
                      src={item.colorways?.[0]?.angles?.[0]?.url}
                      alt={item.name}
                      className="w-12 h-14 rounded-lg object-cover bg-neutral-100 shrink-0"
                    />
                    <div className="truncate">
                      <h4 className="font-medium text-xs text-neutral-900 truncate">{item.name}</h4>
                      <span className="font-mono text-xs text-neutral-800 font-semibold">${item.price}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        addToCart(item, item.sizes?.[0] || 'M', item.colorways?.[0]);
                        onRemoveFromWishlist(item.id);
                      }}
                      className="px-3 py-1.5 rounded-full bg-black hover:bg-neutral-800 text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move to Cart</span>
                    </button>
                    <button
                      onClick={() => onRemoveFromWishlist(item.id)}
                      className="p-1.5 text-neutral-400 hover:text-black cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center space-y-2 text-neutral-500 text-xs">
                <Heart className="w-8 h-8 text-neutral-300 mx-auto" />
                <p>Your wishlist is empty.</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-neutral-200 text-center">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-full border border-neutral-200 text-xs font-medium hover:bg-neutral-50"
            >
              Continue Browsing
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
