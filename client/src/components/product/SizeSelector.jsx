import React, { useState } from 'react';
import { Ruler } from 'lucide-react';

export default function SizeSelector({ sizes = [], activeSize, onSelectSize }) {
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-alabaster-500 uppercase tracking-widest">
          SELECT SIZE
        </span>
        <button
          type="button"
          onClick={() => setShowSizeGuide(prev => !prev)}
          className="text-alabaster-400 hover:text-crimson-500 transition-colors flex items-center gap-1 text-[11px]"
        >
          <Ruler className="w-3.5 h-3.5" />
          <span>SIZE GUIDE</span>
        </button>
      </div>

      {/* Size Buttons Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {sizes.map((sz) => {
          const isSelected = activeSize === sz;
          return (
            <button
              key={sz}
              type="button"
              onClick={() => onSelectSize(sz)}
              className={`py-2.5 px-2 rounded-xl text-xs font-mono tracking-wider font-semibold border transition-all ${
                isSelected
                  ? 'border-crimson-500 bg-crimson-500 text-white shadow-glow-crimson'
                  : 'border-hairline bg-obsidian-850 hover:border-hairline-hover hover:bg-obsidian-800 text-alabaster-200'
              }`}
            >
              {sz}
            </button>
          );
        })}
      </div>

      {/* Size Guide Modal / Expansion */}
      {showSizeGuide && (
        <div className="p-4 rounded-xl bg-obsidian-850 border border-hairline text-xs font-mono space-y-2 animate-fadeIn mt-2">
          <div className="flex items-center justify-between text-alabaster-100 font-bold border-b border-hairline pb-2">
            <span>METRIC SIZING MATRIX</span>
            <button
              onClick={() => setShowSizeGuide(false)}
              className="text-alabaster-500 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center text-[10px] text-alabaster-400 py-1">
            <span className="font-bold text-alabaster-200">US</span>
            <span className="font-bold text-alabaster-200">UK</span>
            <span className="font-bold text-alabaster-200">EU</span>
            <span className="font-bold text-alabaster-200">CM</span>
            <span>8.5</span><span>7.5</span><span>42</span><span>26.5</span>
            <span>9.5</span><span>8.5</span><span>43</span><span>27.5</span>
            <span>10.5</span><span>9.5</span><span>44.5</span><span>28.5</span>
            <span>11.5</span><span>10.5</span><span>45.5</span><span>29.5</span>
          </div>
          <div className="text-[9px] text-alabaster-500 pt-1">
            *True to architectural fit. If between sizes, choose the larger.
          </div>
        </div>
      )}
    </div>
  );
}
