import React from 'react';
import { Search } from 'lucide-react';
import logoImg from '../../assets/logo-512.png';

export default function CatalogTopBar({
  searchQuery = '',
  onSearchChange,
  activeQuickTag = 'ALL',
  onSelectQuickTag,
  productCount = 0,
}) {
  const quickTags = [
    { label: 'ALL', cat: 'all' },
    { label: 'BASIC T-SHIRTS', cat: 'tops' },
    { label: 'POLO T-SHIRTS', cat: 'shirts' },
    { label: 'OVERSIZED T-SHIRTS', cat: 'tops' },
    { label: 'JACKETS', cat: 'outerwear' },
  ];

  return (
    <div className="space-y-4 mb-8">
      {/* Breadcrumb with Logo Beside the Link */}
      <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5 uppercase tracking-wider">
        <a href="/" className="flex items-center gap-1.5 text-neutral-600 hover:text-black transition-colors no-underline">
          <img src={logoImg} alt="AETHER" className="w-3.5 h-3.5 rounded-2xs object-cover" />
          <span>Home</span>
        </a>
        <span>/</span>
        <span className="text-neutral-800 font-semibold">Products</span>
      </div>

      {/* Main Title */}
      <h2 className="font-display font-black text-2xl sm:text-3xl text-black uppercase tracking-tight">
        PRODUCTS
      </h2>

      {/* Search Input + Quick Filter Tags Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        
        {/* Search Bar matching Slide 1 */}
        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            className="w-full bg-[#F5F5F5] border border-neutral-200 rounded-lg pl-9 pr-4 py-2 text-xs text-black placeholder-neutral-400 outline-none focus:border-black transition-colors"
          />
        </div>

        {/* Quick Tag Pills Strip matching Slide 1 */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 text-[11px] font-mono tracking-wider">
          {quickTags.map((tag) => (
            <button
              key={tag.label}
              onClick={() => onSelectQuickTag(tag.label, tag.cat)}
              className={`px-3 py-1.5 rounded border transition-colors whitespace-nowrap cursor-pointer ${
                activeQuickTag === tag.label
                  ? 'bg-black text-white border-black font-semibold'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:border-black'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
