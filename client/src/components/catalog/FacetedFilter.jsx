import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';

export default function FacetedFilter({
  selectedSize = 'all',
  onSelectSize,
  selectedCategory = 'all',
  onSelectCategory,
  inStockOnly = false,
  onToggleInStock,
  maxPrice = 890,
  onPriceChange,
  selectedColor = 'all',
  onSelectColor,
}) {
  const [openSections, setOpenSections] = useState({
    category: true,
    colors: false,
    priceRange: true,
    collections: false,
    tags: false,
    ratings: false,
  });

  const toggleSection = (key) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL', '2X'];

  const categories = [
    { id: 'all', label: 'All Products (10)' },
    { id: 'tops', label: 'Basic T-Shirts (4)' },
    { id: 'shirts', label: 'Casual Shirts (2)' },
    { id: 'outerwear', label: 'Jackets & Hoodies (2)' },
    { id: 'bottoms', label: 'Denim & Trousers (3)' },
    { id: 'sneakers', label: 'Footwear (1)' },
  ];

  const colors = [
    { name: 'Black', hex: '#000000' },
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Sand', hex: '#D4B996' },
    { name: 'Indigo', hex: '#1E3A8A' },
    { name: 'Olive', hex: '#4D533C' },
    { name: 'Charcoal', hex: '#27272A' },
  ];

  return (
    <aside className="w-full lg:w-64 bg-white space-y-6 select-none shrink-0">
      
      {/* Title */}
      <div className="pb-3 border-b border-neutral-200">
        <h3 className="font-bold text-base text-black tracking-tight">
          Filters
        </h3>
      </div>

      {/* 1. Size Filter */}
      <div className="space-y-2.5">
        <span className="text-xs font-semibold text-neutral-800 block">
          Size
        </span>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((sz) => {
            const isSelected = selectedSize.toUpperCase() === sz;
            return (
              <button
                key={sz}
                onClick={() => onSelectSize(isSelected ? 'all' : sz)}
                className={`w-9 h-8 rounded text-xs font-medium border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:border-black'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Availability Filter */}
      <div className="space-y-2 pt-2 border-t border-neutral-100">
        <span className="text-xs font-semibold text-neutral-800 block">
          Availability
        </span>
        <div className="space-y-1.5 text-xs text-neutral-600">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => onToggleInStock(e.target.checked)}
              className="rounded border-neutral-300 text-black focus:ring-0 cursor-pointer"
            />
            <span>Availability (450)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-neutral-400">
            <input
              type="checkbox"
              disabled
              className="rounded border-neutral-300 cursor-not-allowed"
            />
            <span>Out Of Stock (10)</span>
          </label>
        </div>
      </div>

      {/* 3. Category Accordion */}
      <div className="border-t border-neutral-100 pt-3">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full text-xs font-semibold text-neutral-800 py-1.5 cursor-pointer"
        >
          <span>Category</span>
          {openSections.category ? <ChevronDown className="w-4 h-4 text-neutral-400" /> : <ChevronRight className="w-4 h-4 text-neutral-400" />}
        </button>

        {openSections.category && (
          <div className="mt-2 space-y-1.5 text-xs text-neutral-600 pl-1">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => onSelectCategory(c.id)}
                className={`block w-full text-left py-1 transition-colors cursor-pointer ${
                  selectedCategory === c.id ? 'font-bold text-black' : 'hover:text-black'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 4. Colors Accordion */}
      <div className="border-t border-neutral-100 pt-3">
        <button
          onClick={() => toggleSection('colors')}
          className="flex items-center justify-between w-full text-xs font-semibold text-neutral-800 py-1.5 cursor-pointer"
        >
          <span>Colors</span>
          {openSections.colors ? <ChevronDown className="w-4 h-4 text-neutral-400" /> : <ChevronRight className="w-4 h-4 text-neutral-400" />}
        </button>

        {openSections.colors && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {colors.map((c) => {
              const isSelected = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  onClick={() => onSelectColor(isSelected ? 'all' : c.name)}
                  className="w-6 h-6 rounded-full border border-neutral-300 flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                >
                  {isSelected && <Check className={`w-3.5 h-3.5 ${c.name === 'White' ? 'text-black' : 'text-white'}`} />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Price Range Accordion */}
      <div className="border-t border-neutral-100 pt-3">
        <button
          onClick={() => toggleSection('priceRange')}
          className="flex items-center justify-between w-full text-xs font-semibold text-neutral-800 py-1.5 cursor-pointer"
        >
          <span>Price Range</span>
          {openSections.priceRange ? <ChevronDown className="w-4 h-4 text-neutral-400" /> : <ChevronRight className="w-4 h-4 text-neutral-400" />}
        </button>

        {openSections.priceRange && (
          <div className="mt-3 space-y-2">
            <input
              type="range"
              min={50}
              max={890}
              step={10}
              value={maxPrice}
              onChange={(e) => onPriceChange(Number(e.target.value))}
              className="w-full accent-black h-1.5 bg-neutral-200 rounded cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-neutral-500">
              <span>$50</span>
              <span className="font-bold text-black">${maxPrice}</span>
            </div>
          </div>
        )}
      </div>

      {/* 6. Collections Accordion */}
      <div className="border-t border-neutral-100 pt-3">
        <button
          onClick={() => toggleSection('collections')}
          className="flex items-center justify-between w-full text-xs font-semibold text-neutral-800 py-1.5 cursor-pointer"
        >
          <span>Collections</span>
          {openSections.collections ? <ChevronDown className="w-4 h-4 text-neutral-400" /> : <ChevronRight className="w-4 h-4 text-neutral-400" />}
        </button>
        {openSections.collections && (
          <div className="mt-2 space-y-1 text-xs text-neutral-600 pl-1">
            <div className="cursor-pointer hover:text-black">Summer Essentials 2026</div>
            <div className="cursor-pointer hover:text-black">Raw Japanese Selvedge</div>
            <div className="cursor-pointer hover:text-black">Permanent Archive</div>
          </div>
        )}
      </div>

      {/* 7. Tags Accordion */}
      <div className="border-t border-neutral-100 pt-3">
        <button
          onClick={() => toggleSection('tags')}
          className="flex items-center justify-between w-full text-xs font-semibold text-neutral-800 py-1.5 cursor-pointer"
        >
          <span>Tags</span>
          {openSections.tags ? <ChevronDown className="w-4 h-4 text-neutral-400" /> : <ChevronRight className="w-4 h-4 text-neutral-400" />}
        </button>
        {openSections.tags && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Cotton', 'Boxy', 'Slim', 'Heavyweight', 'Denim'].map(t => (
              <span key={t} className="text-[10px] bg-neutral-100 px-2 py-0.5 rounded text-neutral-600">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 8. Ratings Accordion */}
      <div className="border-t border-neutral-100 pt-3 pb-2">
        <button
          onClick={() => toggleSection('ratings')}
          className="flex items-center justify-between w-full text-xs font-semibold text-neutral-800 py-1.5 cursor-pointer"
        >
          <span>Ratings</span>
          {openSections.ratings ? <ChevronDown className="w-4 h-4 text-neutral-400" /> : <ChevronRight className="w-4 h-4 text-neutral-400" />}
        </button>
        {openSections.ratings && (
          <div className="mt-2 text-xs text-neutral-600 space-y-1">
            <div className="cursor-pointer hover:text-black">★ 4.5 & Above</div>
            <div className="cursor-pointer hover:text-black">★ 4.0 & Above</div>
          </div>
        )}
      </div>

    </aside>
  );
}
