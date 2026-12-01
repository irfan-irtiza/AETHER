import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { createPaymentIntent, processOrder } from '../../services/api';
import OrderSuccess from './OrderSuccess';
import { X, Lock, ShieldCheck, CreditCard, Truck, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose }) {
  const { cartItems, promoCode, clearCart, subtotal, discountAmount, shippingAmount, total } = useCart();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: 'NY',
    zip: '',
    country: 'United States',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!isOpen) return null;

  const handleCardNumberChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };

  const handleExpiryChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      setFormData(prev => ({ ...prev, cardExpiry: `${raw.slice(0, 2)}/${raw.slice(2)}` }));
    } else {
      setFormData(prev => ({ ...prev, cardExpiry: raw }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      if (cartItems.length === 0) {
        throw new Error('Your cart is empty.');
      }
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.address || !formData.zip) {
        throw new Error('Please fill all mandatory shipping address fields.');
      }

      const cleanCard = formData.cardNumber.replace(/\s/g, '');
      if (cleanCard.length < 15) {
        throw new Error('Please enter a valid credit card number.');
      }

      const intentResult = await createPaymentIntent(cartItems, promoCode?.code);

      const orderResult = await processOrder({
        intentId: intentResult.intentId,
        items: cartItems,
        promoCode: promoCode?.code,
        customer: {
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          zip: formData.zip.trim(),
          country: formData.country,
        },
        payment: {
          cardNumberLast4: cleanCard.slice(-4),
          cardHolder: formData.cardName.trim() || `${formData.firstName} ${formData.lastName}`,
        },
      });

      clearCart();
      setConfirmedOrder(orderResult);
    } catch (err) {
      console.error('Checkout error:', err);
      setErrorMessage(err.message || 'Payment processing failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="fixed inset-0" onClick={confirmedOrder ? undefined : onClose} />

      <div className="relative w-full max-w-4xl bg-white rounded-4xl sm:rounded-5xl shadow-2xl overflow-hidden z-10 my-auto">
        
        {!confirmedOrder && (
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-2 rounded-full hover:bg-neutral-100 text-black/60 hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        )}

        {confirmedOrder ? (
          <div className="p-6 sm:p-10">
            <OrderSuccess
              orderData={confirmedOrder}
              onContinue={() => {
                setConfirmedOrder(null);
                onClose();
              }}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] overflow-y-auto">
            
            {/* Left Column: Form Fields */}
            <div className="lg:col-span-7 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-black/10 space-y-6">
              
              <div>
                <h2 className="font-integral text-2xl sm:text-3xl font-black text-black uppercase">
                  Checkout
                </h2>
                <p className="text-xs text-black/60 mt-1">
                  Secure 256-bit SSL encrypted delivery settlement
                </p>
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-[#FF3333] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                
                {/* 1. Contact & Shipping */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-black uppercase tracking-wider block">
                    1. Shipping Information
                  </span>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="firstName"
                      required
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                    <input
                      type="text"
                      name="lastName"
                      required
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                  </div>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                  />

                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                  />

                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                    <input
                      type="text"
                      name="state"
                      required
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                    <input
                      type="text"
                      name="zip"
                      required
                      placeholder="Postal Code"
                      value={formData.zip}
                      onChange={handleInputChange}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                  </div>
                </div>

                {/* 2. Payment Details */}
                <div className="space-y-3 pt-3 border-t border-black/10">
                  <span className="text-xs font-bold text-black uppercase tracking-wider block">
                    2. Payment Method
                  </span>

                  <div className="relative">
                    <input
                      type="text"
                      name="cardNumber"
                      required
                      placeholder="Card Number (•••• •••• •••• ••••)"
                      value={formData.cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full bg-[#F0F0F0] rounded-xl pl-11 pr-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                    <CreditCard className="w-5 h-5 text-black/40 absolute left-3.5 top-3.5" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="cardExpiry"
                      required
                      placeholder="MM / YY"
                      value={formData.cardExpiry}
                      onChange={handleExpiryChange}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                    <input
                      type="password"
                      name="cardCvc"
                      required
                      maxLength={4}
                      placeholder="CVC"
                      value={formData.cardCvc}
                      onChange={(e) => setFormData(prev => ({ ...prev, cardCvc: e.target.value.replace(/\D/g, '') }))}
                      className="bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none"
                    />
                  </div>

                  <input
                    type="text"
                    name="cardName"
                    placeholder="Name on Card"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    className="w-full bg-[#F0F0F0] rounded-xl px-4 py-3 text-sm text-black placeholder-black/40 outline-none uppercase"
                  />
                </div>

              </form>

            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#FAFAFA] flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-black">
                  Order Summary ({cartItems.length} items)
                </h3>

                {/* Items List */}
                <div className="divide-y divide-black/10 max-h-56 overflow-y-auto pr-1">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3 min-w-0">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-[#F0EEED] shrink-0" />
                        <div className="truncate">
                          <div className="font-bold text-black truncate">{item.name}</div>
                          <div className="text-black/60">{item.size} • {item.colorway} (x{item.quantity})</div>
                        </div>
                      </div>
                      <span className="font-bold text-black ml-2 shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-black/10 pt-3 space-y-2 text-sm text-black/60">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-black">${subtotal.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#FF3333]">
                      <span>Discount ({promoCode?.code})</span>
                      <span className="font-bold">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-black">
                      {shippingAmount === 0 ? 'Free' : `$${shippingAmount.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-bold text-black border-t border-black/10 pt-3">
                    <span>Total</span>
                    <span className="text-xl">${total.toFixed(2)}</span>
                  </div>
                </div>

              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-black hover:bg-neutral-800 disabled:opacity-50 text-white font-medium text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Processing Payment...</span>
                    </>
                  ) : (
                    <>
                      <span>Pay ${total.toFixed(2)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
