import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { ArrowRight, Compass, ShieldAlert, Sparkles, Layers, Box, Cpu } from 'lucide-react';

export default function HeroBento({ onSelectProduct, onExploreCatalog }) {
  const { addToCart } = useCart();
  
  // Real-time release countdown clock simulation
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 22, seconds: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format2Digits = (n) => String(n).padStart(2, '0');

  const heroItem = {
    id: 'kinetic-titanium-01',
    name: 'KINETIC TITANIUM 01',
    subtitle: 'Articulated Mechanical Exoskeleton Sneaker',
    price: 680,
    colorways: [
      {
        id: 'obsidian-black',
        name: 'Triple Obsidian',
        hex: '#0F0F12',
        angles: [
          { label: 'Hero Profile', url: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=85' }
        ]
      }
    ],
    sizes: ['US 8.5', 'US 9.5', 'US 10.5', 'US 11.5']
  };

  return (
    <section className="relative pt-6 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader & Micro Index */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-hairline pb-4 mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-crimson-500 font-mono text-xs tracking-tactical uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-500 animate-ping" />
              <span>COLLECTION 2026 // CAPSULE 01</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-alabaster-100 uppercase tracking-tighter mt-1">
              ARCHITECTURAL <span className="text-alabaster-500 font-light">KINETICS</span>
            </h1>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs text-alabaster-400">
            <div className="text-right">
              <div className="text-[10px] text-alabaster-500 uppercase tracking-widest">BATCH PROTOCOL</div>
              <div className="text-alabaster-100 font-bold tracking-wider">RESTRICTED DROP 01/200</div>
            </div>
            <div className="h-8 w-[1px] bg-hairline" />
            <div className="text-right">
              <div className="text-[10px] text-crimson-500 uppercase tracking-widest font-semibold flex items-center gap-1 justify-end">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" />
                VAULT LOCK IN
              </div>
              <div className="text-alabaster-100 font-mono font-bold tracking-widest">
                {format2Digits(timeLeft.hours)}:{format2Digits(timeLeft.minutes)}:{format2Digits(timeLeft.seconds)}
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Main Hero Card (Large Feature - 8 Columns) */}
          <div className="lg:col-span-8 group relative bg-obsidian-800/80 rounded-2xl border border-hairline hover:border-hairline-hover transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[520px] p-6 sm:p-10 shadow-subtle-card">
            
            {/* Background High-Fashion Editorial Imagery with Subtle Gradient Darkening */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1600&q=85"
                alt="Kinetic Titanium 01 Mechanical Footwear"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-900/60 to-obsidian-950/40" />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950/90 via-transparent to-obsidian-950/30" />
            </div>

            {/* Top Bar Badges */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian-900/85 backdrop-blur-md border border-hairline text-[11px] font-mono text-alabaster-200">
                <Sparkles className="w-3.5 h-3.5 text-crimson-500" />
                <span className="tracking-widest uppercase">FLAGSHIP SILHOUETTE</span>
              </div>
              <span className="text-xl sm:text-2xl font-mono font-bold text-alabaster-100 tracking-tight">
                $680 <span className="text-xs text-alabaster-500 font-normal line-through">$780</span>
              </span>
            </div>

            {/* Bottom Content Area */}
            <div className="relative z-10 pt-24 max-w-xl">
              <div className="text-[11px] font-mono text-amber-500 tracking-widest uppercase mb-1 flex items-center gap-2">
                <span>VIBRAM CHASSIS</span>
                <span>•</span>
                <span>TITANIUM EXOSKELETON</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-alabaster-100 uppercase tracking-tight leading-none mb-3 group-hover:text-white transition-colors">
                KINETIC TITANIUM 01
              </h2>
              <p className="font-body text-sm text-alabaster-300 leading-relaxed line-clamp-2 mb-6">
                Engineered with an aerospace-grade 3D printed titanium heel lattice and dual-density nitrogen foam dampening. Complete with magnetic rapid-cinch cordage.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onSelectProduct('kinetic-titanium-01')}
                  className="px-6 py-3 rounded-full bg-crimson-500 hover:bg-crimson-600 text-white font-mono text-xs font-semibold tracking-widest uppercase transition-all shadow-glow-crimson flex items-center gap-2 group/btn"
                >
                  <span>INSPECT PIECE & 360°</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => addToCart(heroItem, 'US 9.5', heroItem.colorways[0])}
                  className="px-6 py-3 rounded-full bg-obsidian-900/90 hover:bg-obsidian-750 text-alabaster-200 hover:text-white font-mono text-xs tracking-widest uppercase border border-hairline hover:border-hairline-hover transition-all backdrop-blur-md"
                >
                  QUICK BAG (US 9.5)
                </button>
              </div>
            </div>

          </div>

          {/* Right Column Bento Stack (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            
            {/* Tile 2: Materials & Craftsmanship Callout */}
            <div className="bg-obsidian-800/80 rounded-2xl border border-hairline hover:border-hairline-hover transition-all p-6 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-alabaster-500 mb-4">
                  <span className="flex items-center gap-1.5 text-alabaster-300">
                    <Layers className="w-4 h-4 text-amber-500" />
                    MATERIAL SCHEMATIC
                  </span>
                  <span className="text-[10px] text-alabaster-500">ISO 9001 / CERT</span>
                </div>
                <h3 className="font-display font-bold text-lg text-alabaster-100 tracking-tight uppercase mb-2">
                  AEROSPACE ALLOY & DYNEEMA
                </h3>
                <p className="font-body text-xs text-alabaster-400 leading-relaxed mb-4">
                  Every silhouette incorporates ultra-high molecular weight polyethylene composite fiber, 15x stronger than steel by weight.
                </p>
              </div>

              <div className="pt-3 border-t border-hairline flex items-center justify-between text-[11px] font-mono">
                <span className="text-alabaster-500">WEIGHT: 310G</span>
                <span className="text-crimson-500 font-semibold tracking-wider">CIVITANOVA MARCHE, IT</span>
              </div>
            </div>

            {/* Tile 3: 360° Atelier & Colorway Studio Hook */}
            <div
              onClick={() => onSelectProduct('kinetic-titanium-01')}
              className="group cursor-pointer bg-gradient-to-br from-obsidian-800/90 to-obsidian-850 rounded-2xl border border-hairline hover:border-hairline-hover transition-all p-6 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-alabaster-300">
                  <Box className="w-4 h-4 text-crimson-500" />
                  <span>STUDIO PERSPECTIVE</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-crimson-500/20 text-crimson-500 border border-crimson-500/30">
                  360° ROTATION
                </span>
              </div>

              <h3 className="font-display font-bold text-base text-alabaster-100 uppercase tracking-tight mb-1 group-hover:text-white transition-colors">
                TACTILE STUDIO VIEWER
              </h3>
              <p className="font-body text-xs text-alabaster-400 mb-4">
                Toggle through lateral hero, aerial dorsal, outsole tread geometry, and macro textures.
              </p>

              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-[#0F0F12] border border-hairline" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#C5C7CB] border border-hairline" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#B81D13] border border-hairline" />
                <span className="text-[10px] font-mono text-alabaster-500 ml-1">3 COLORWAYS READY</span>
              </div>
            </div>

            {/* Tile 4: Fast Navigation Callout */}
            <div
              onClick={onExploreCatalog}
              className="bg-obsidian-800/60 rounded-2xl border border-hairline hover:border-hairline-hover p-5 cursor-pointer transition-all flex items-center justify-between group"
            >
              <div>
                <span className="text-[10px] font-mono text-alabaster-500 uppercase tracking-widest">
                  EXPLORE ARCHIVE
                </span>
                <div className="text-sm font-display font-bold text-alabaster-100 group-hover:text-crimson-500 transition-colors uppercase">
                  VIEW FULL 2026 CATALOG →
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-obsidian-750 flex items-center justify-center border border-hairline group-hover:bg-crimson-500 group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
