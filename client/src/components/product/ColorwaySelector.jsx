import React from 'react';
import { Check } from 'lucide-react';

export default function ColorwaySelector({ colorways = [], activeColorway, onSelectColorway }) {
  if (!colorways || colorways.length <= 1) return null;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-alabaster-500 uppercase tracking-widest">
          COLORWAY PALETTE
        </span>
        <span className="text-alabaster-200 font-semibold uppercase tracking-wider">
          {activeColorway?.name}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {colorways.map((c) => {
          const isSelected = activeColorway?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectColorway(c)}
              className={`group relative flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-xs font-mono ${
                isSelected
                  ? 'border-crimson-500 bg-obsidian-750 text-white shadow-glow-crimson'
                  : 'border-hairline bg-obsidian-850 hover:border-hairline-hover text-alabaster-400'
              }`}
            >
              {/* Color swatch dot */}
              <span
                className="w-4 h-4 rounded-full border border-white/20 shadow-inner flex items-center justify-center shrink-0"
                style={{ backgroundColor: c.hex }}
              >
                {isSelected && <Check className="w-2.5 h-2.5 text-white filter drop-shadow" />}
              </span>
              <span className="tracking-wide text-[11px] truncate">{c.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
