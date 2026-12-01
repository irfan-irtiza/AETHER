import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import AKLogo from '../brand/AKLogo';
import { CheckCircle2, ArrowRight, Truck, Printer } from 'lucide-react';

export default function OrderSuccess({ orderData, onContinue }) {
  useEffect(() => {
    try {
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#000000', '#FFC633', '#FF3333', '#F0F0F0'],
      });
    } catch (e) {}
  }, []);

  if (!orderData) return null;

  const {
    orderNumber,
    trackingNumber,
    status,
    customer,
    payment,
    summary,
  } = orderData;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 sm:p-10 space-y-6 text-black animate-fadeIn">
      
      {/* Header */}
      <div className="text-center space-y-3 pb-6 border-b border-black/10">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h3 className="font-integral text-2xl sm:text-3xl font-black text-black uppercase">
          Order Confirmed!
        </h3>

        <p className="text-sm text-black/60 max-w-md mx-auto">
          Thank you for choosing AETHER. We've sent your delivery tracking details to <strong>{customer?.email}</strong>.
        </p>
      </div>

      {/* Tracking Card */}
      <div className="bg-[#F2F0F1] rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs text-black/60 font-medium block">Order Number</span>
          <span className="font-integral font-black text-lg text-black">{orderNumber}</span>
        </div>

        <div className="sm:text-right">
          <span className="text-xs text-black/60 font-medium flex items-center gap-1 justify-end">
            <Truck className="w-3.5 h-3.5" />
            Tracking Number
          </span>
          <span className="font-mono font-bold text-sm text-black">{trackingNumber}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="border border-black/10 rounded-2xl p-5 space-y-2 text-sm text-black/70">
        <div className="flex justify-between">
          <span>Delivery Address:</span>
          <span className="font-semibold text-black">{customer?.shippingAddress}</span>
        </div>
        <div className="flex justify-between">
          <span>Payment Method:</span>
          <span className="font-semibold text-black">Card ending in •••• {payment?.last4}</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-black/10 text-base font-bold text-black">
          <span>Total Paid:</span>
          <span>${summary?.total?.toFixed(2)} USD</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
        <button
          onClick={() => window.print()}
          className="w-full sm:w-auto px-6 py-3 rounded-full border border-black/15 text-sm font-medium hover:bg-neutral-100 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print Receipt</span>
        </button>

        <button
          onClick={onContinue}
          className="w-full sm:w-auto px-10 py-3.5 rounded-full bg-black hover:bg-neutral-800 text-white text-sm font-medium transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
