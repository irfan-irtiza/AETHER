import React from 'react';
import { Shield, Sparkles, Cpu, Layers, Disc3 } from 'lucide-react';

export default function KineticShowcase({ onInspectPiece }) {
  return (
    <section className="py-20 border-t border-hairline relative overflow-hidden bg-obsidian-950">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-crimson-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-850 border border-hairline text-[10px] font-mono tracking-widest text-amber-500 uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>ATELIER SPECIFICATION 2026</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-alabaster-100 uppercase tracking-tight">
            DECONSTRUCTED <span className="text-crimson-500">PRECISION</span>
          </h2>

          <p className="font-body text-sm text-alabaster-400 leading-relaxed">
            Every garment and sneaker silhouette is prototyped as a kinetic wearable machine. Zero compromise between brutalist structural geometry and extreme biomechanical comfort.
          </p>
        </div>

        {/* 3 Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-obsidian-900 border border-hairline rounded-2xl p-6 sm:p-8 space-y-4 hover:border-hairline-hover transition-all group">
            <div className="w-12 h-12 rounded-xl bg-obsidian-800 border border-hairline flex items-center justify-center text-crimson-500 group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-alabaster-100 uppercase">
              AEROSPACE COMPOSITES
            </h3>
            <p className="font-body text-xs text-alabaster-400 leading-relaxed">
              3D printed grade-5 titanium heel cages, Dyneema composite sailcloth fabrics, and multi-layer Schoeller waterproofing membranes.
            </p>
            <div className="text-[10px] font-mono text-crimson-500 pt-2 tracking-widest uppercase">
              15X STRENGTH TO WEIGHT RATIO →
            </div>
          </div>

          <div className="bg-obsidian-900 border border-hairline rounded-2xl p-6 sm:p-8 space-y-4 hover:border-hairline-hover transition-all group">
            <div className="w-12 h-12 rounded-xl bg-obsidian-800 border border-hairline flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
              <Disc3 className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-alabaster-100 uppercase">
              360° ATELIER DIGITAL TWIN
            </h3>
            <p className="font-body text-xs text-alabaster-400 leading-relaxed">
              Inspect lateral profiles, dorsal vantage points, and micro-fiber weaving with our continuous multi-perspective tactile studio engine.
            </p>
            <div className="text-[10px] font-mono text-amber-500 pt-2 tracking-widest uppercase">
              HIGH DENSITY MACRO ZOOM →
            </div>
          </div>

          <div className="bg-obsidian-900 border border-hairline rounded-2xl p-6 sm:p-8 space-y-4 hover:border-hairline-hover transition-all group">
            <div className="w-12 h-12 rounded-xl bg-obsidian-800 border border-hairline flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-alabaster-100 uppercase">
              RESTRICTED BATCH REGISTRY
            </h3>
            <p className="font-body text-xs text-alabaster-400 leading-relaxed">
              Each production run is laser serialized and logged into the AETHER archive. Includes signed certificate of authenticity and armored air dispatch.
            </p>
            <div className="text-[10px] font-mono text-emerald-400 pt-2 tracking-widest uppercase">
              PROVENANCE ENCRYPTED →
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
