import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex gap-4 p-3.5 rounded-xl bg-obsidian-850/60 border border-hairline hover:border-hairline-hover transition-colors">
      
      {/* Thumbnail */}
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-obsidian-900 shrink-0 border border-hairline">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col justify-between flex-grow min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-display font-bold text-xs sm:text-sm text-alabaster-100 uppercase tracking-tight truncate leading-tight">
              {item.name}
            </h4>
            <button
              onClick={() => onRemove(item.id, item.size, item.colorway)}
              className="text-alabaster-500 hover:text-crimson-500 transition-colors p-1"
              aria-label="Remove item"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-alabaster-400">
            <span className="px-1.5 py-0.5 rounded bg-obsidian-800 border border-hairline text-alabaster-200">
              {item.size}
            </span>
            <span>•</span>
            <span className="truncate">{item.colorway}</span>
          </div>
        </div>

        {/* Quantity Controls & Line Price */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center border border-hairline rounded-lg bg-obsidian-800">
            <button
              onClick={() => onUpdateQuantity(item.id, item.size, item.colorway, item.quantity - 1)}
              className="p-1 px-2 text-alabaster-400 hover:text-white transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="font-mono text-xs font-semibold px-2 text-alabaster-100">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.size, item.colorway, item.quantity + 1)}
              className="p-1 px-2 text-alabaster-400 hover:text-white transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <div className="text-right font-mono">
            <div className="text-sm font-bold text-alabaster-100">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            {item.quantity > 1 && (
              <div className="text-[9px] text-alabaster-500">
                ${item.price} ea
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
