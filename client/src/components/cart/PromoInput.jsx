import React, { useState } from 'react';
import { Tag, X, Loader2 } from 'lucide-react';

export default function PromoInput({
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  isApplying,
  error,
}) {
  const [inputCode, setInputCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    onApplyPromo(inputCode.trim());
    setInputCode('');
  };

  return (
    <div className="space-y-2">
      {appliedPromo ? (
        <div className="flex items-center justify-between p-3 rounded-full bg-[#F0F0F0] text-xs">
          <div className="flex items-center gap-2 pl-2">
            <Tag className="w-4 h-4 text-black" />
            <span className="font-bold text-black uppercase">{appliedPromo.code}</span>
            <span className="text-black/60">({appliedPromo.description})</span>
          </div>
          <button
            onClick={onRemovePromo}
            className="p-1.5 rounded-full hover:bg-neutral-300 text-black cursor-pointer"
            title="Remove code"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-grow">
            <Tag className="w-4 h-4 text-black/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="Add promo code"
              className="w-full bg-[#F0F0F0] rounded-full pl-11 pr-4 py-3 text-xs sm:text-sm text-black placeholder-black/40 outline-none uppercase font-medium"
            />
          </div>
          <button
            type="submit"
            disabled={isApplying || !inputCode.trim()}
            className="px-6 py-3 bg-black hover:bg-neutral-800 disabled:opacity-40 text-white rounded-full text-xs sm:text-sm font-medium transition-colors shrink-0 cursor-pointer"
          >
            {isApplying ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
          </button>
        </form>
      )}

      {error && (
        <div className="text-xs text-[#FF3333] pl-2">
          {error}
        </div>
      )}
    </div>
  );
}
