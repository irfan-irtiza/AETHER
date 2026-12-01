import React from 'react';
import { Truck, CheckCircle2 } from 'lucide-react';

export default function ShippingProgress({ progress, isFree, amountRemaining }) {
  return (
    <div className="bg-obsidian-850 border border-hairline rounded-xl p-3.5 space-y-2">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="flex items-center gap-1.5 text-alabaster-300">
          <Truck className={`w-3.5 h-3.5 ${isFree ? 'text-emerald-400' : 'text-amber-500'}`} />
          <span className="tracking-widest uppercase text-[10px]">
            ARMORED AIR DISPATCH
          </span>
        </span>

        {isFree ? (
          <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            UNLOCKED (FREE)
          </span>
        ) : (
          <span className="text-amber-500 font-semibold text-[11px]">
            ADD ${amountRemaining.toFixed(2)} FOR FREE
          </span>
        )}
      </div>

      {/* Progress Track */}
      <div className="w-full bg-obsidian-750 h-1.5 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 rounded-full ${
            isFree
              ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
              : 'bg-gradient-to-r from-amber-500 to-crimson-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[9px] font-mono text-alabaster-500">
        <span>$0</span>
        <span>$250 THRESHOLD</span>
      </div>
    </div>
  );
}
