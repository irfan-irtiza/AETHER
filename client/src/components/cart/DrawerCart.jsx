import React, { useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { X, Trash2, Minus, Plus, ArrowRight, Tag } from 'lucide-react';
import PromoInput from './PromoInput';

export default function DrawerCart({ onOpenCheckout }) {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingAmount,
    total,
    promoCode,
    promoError,
    isApplyingPromo,
    applyPromo,
    removePromo,
    totalItemCount,
  } = useCart();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-lg bg-white shadow-2xl flex flex-col justify-between h-full z-10">
          
          {/* Header */}
          <div className="p-6 border-b border-black/10 flex items-center justify-between">
            <h3 className="font-integral text-2xl font-black text-black uppercase">
              YOUR CART ({totalItemCount})
            </h3>
            <button
              onClick={closeCart}
              className="p-2 rounded-full hover:bg-neutral-100 text-black/60 hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.colorway}`}
                  className="flex gap-4 p-4 rounded-2.5xl border border-black/10 bg-white"
                >
                  {/* Thumbnail (#F0EEED) */}
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#F0EEED] shrink-0 p-2 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                  </div>

                  {/* Details */}
                  <div className="flex flex-col justify-between flex-grow min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-base text-black truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id, item.size, item.colorway)}
                          className="text-[#FF3333] hover:text-red-700 p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs text-black/60 space-y-0.5 mt-1 font-normal">
                        <div>Size: <span className="font-medium text-black">{item.size}</span></div>
                        <div>Color: <span className="font-medium text-black">{item.colorway}</span></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="font-bold text-lg text-black">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center bg-[#F0F0F0] rounded-full px-3 py-1.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.colorway, item.quantity - 1)}
                          className="text-black hover:text-black/60 p-0.5 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-semibold text-xs px-3 select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.colorway, item.quantity + 1)}
                          className="text-black hover:text-black/60 p-0.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center space-y-3">
                <p className="text-black/60 text-sm">Your cart is currently empty.</p>
                <button
                  onClick={closeCart}
                  className="px-8 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-black/10 bg-white space-y-4">
              <h4 className="font-bold text-lg text-black">Order Summary</h4>

              <div className="space-y-2 text-sm text-black/60 font-normal">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-black">${subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#FF3333]">
                    <span>Discount (-20%)</span>
                    <span className="font-bold">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-black">
                    {shippingAmount === 0 ? 'Free' : `$${shippingAmount.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between pt-3 border-t border-black/10 text-base font-bold text-black">
                  <span>Total</span>
                  <span className="text-xl">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo input */}
              <div className="pt-1">
                <PromoInput
                  appliedPromo={promoCode}
                  onApplyPromo={applyPromo}
                  onRemovePromo={removePromo}
                  isApplying={isApplyingPromo}
                  error={promoError}
                />
              </div>

              {/* Go to Checkout Button */}
              <button
                onClick={() => {
                  closeCart();
                  onOpenCheckout();
                }}
                className="w-full py-4 rounded-full bg-black hover:bg-neutral-800 text-white font-medium text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
