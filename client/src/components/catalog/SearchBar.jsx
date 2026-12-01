import React, { useState, useEffect, useRef } from 'react';
import { fetchProductSuggestions } from '../../services/api';
import { Search, X, ArrowRight } from 'lucide-react';

export default function SearchBar({ onSelectProduct, isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [matchedProducts, setMatchedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setMatchedProducts([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetchProductSuggestions(query);
        setSuggestions(res.suggestions || []);
        setMatchedProducts(res.products || []);
      } catch (err) {
        console.error('Suggest error:', err);
      } finally {
        setIsLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col items-center pt-20 px-4 sm:px-6 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl z-10 space-y-4">
        
        {/* Search Input Box */}
        <div className="relative flex items-center bg-white rounded-full px-5 py-4 shadow-2xl border border-black/10">
          <Search className="w-5 h-5 text-black/40 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for t-shirts, jeans, hoodies, sneakers..."
            className="w-full bg-transparent text-black placeholder-black/40 text-base sm:text-lg outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full hover:bg-neutral-100 text-black/40 hover:text-black mr-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-black rounded-full text-xs font-medium cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Suggestions Pills */}
        {suggestions.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap text-xs bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-black/10">
            <span className="text-black/60 font-medium">Trending:</span>
            {suggestions.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-3 py-1 rounded-full bg-[#F0F0F0] hover:bg-black hover:text-white text-black font-medium transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Live Search Results List */}
        {matchedProducts.length > 0 && (
          <div className="bg-white rounded-3xl p-4 shadow-2xl border border-black/10 divide-y divide-black/10 max-h-[60vh] overflow-y-auto">
            {matchedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onSelectProduct(p.id);
                  onClose();
                }}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#F0F0F0] cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F0EEED] shrink-0 p-1">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-black">{p.name}</h4>
                    <p className="text-xs text-black/60 capitalize">{p.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-bold text-base text-black">${p.price}</span>
                  <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
