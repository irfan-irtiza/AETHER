import React, { useState, useEffect } from 'react';
import ImageZoomLens from './ImageZoomLens';
import { RotateCw, Eye, Maximize2, Compass } from 'lucide-react';

export default function AngleViewer({ angles = [], productName = '', activeColorwayName = '' }) {
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(false);

  // Auto-orbit 360 rotation simulator
  useEffect(() => {
    let interval;
    if (isAutoRotating && angles.length > 1) {
      interval = setInterval(() => {
        setActiveAngleIndex(prev => (prev + 1) % angles.length);
      }, 1600);
    }
    return () => clearInterval(interval);
  }, [isAutoRotating, angles.length]);

  if (!angles || angles.length === 0) return null;

  const currentAngle = angles[activeAngleIndex] || angles[0];

  return (
    <div className="space-y-4">
      {/* Main Perspective Display Frame */}
      <div className="relative aspect-square sm:aspect-[4/3] bg-obsidian-850 rounded-2xl border border-hairline overflow-hidden flex items-center justify-center shadow-subtle-card">
        <ImageZoomLens
          src={currentAngle.url}
          alt={`${productName} — ${currentAngle.label} (${activeColorwayName})`}
          zoomLevel={2.5}
        />

        {/* Top Floating Controls */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
          <div className="pointer-events-auto bg-obsidian-900/90 backdrop-blur-md border border-hairline px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest text-alabaster-300 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-500 animate-pulse" />
            <span className="uppercase">{currentAngle.label}</span>
            <span className="text-alabaster-500">[{activeAngleIndex + 1}/{angles.length}]</span>
          </div>

          <button
            type="button"
            onClick={() => setIsAutoRotating(prev => !prev)}
            className={`pointer-events-auto px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest flex items-center gap-1.5 border transition-all ${
              isAutoRotating
                ? 'bg-crimson-500 text-white border-crimson-400 shadow-glow-crimson'
                : 'bg-obsidian-900/90 text-alabaster-400 border-hairline hover:text-white hover:border-hairline-hover'
            }`}
          >
            <RotateCw className={`w-3 h-3 ${isAutoRotating ? 'animate-spin' : ''}`} />
            <span>{isAutoRotating ? 'ORBITING' : '360° ORBIT'}</span>
          </button>
        </div>
      </div>

      {/* Angle Selector Strip */}
      <div className="grid grid-cols-4 gap-2.5">
        {angles.map((angle, idx) => {
          const isSelected = idx === activeAngleIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveAngleIndex(idx);
                setIsAutoRotating(false);
              }}
              className={`group relative rounded-xl border p-1.5 text-left transition-all overflow-hidden ${
                isSelected
                  ? 'border-crimson-500 bg-obsidian-800 shadow-glow-crimson'
                  : 'border-hairline bg-obsidian-850/60 hover:border-hairline-hover hover:bg-obsidian-800'
              }`}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-obsidian-900 mb-1.5">
                <img
                  src={angle.url}
                  alt={angle.label}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    isSelected ? 'scale-105' : 'group-hover:scale-105 opacity-70 group-hover:opacity-100'
                  }`}
                />
              </div>
              <div className="px-0.5">
                <div className={`text-[9px] font-mono tracking-wider truncate uppercase ${
                  isSelected ? 'text-white font-bold' : 'text-alabaster-500 group-hover:text-alabaster-300'
                }`}>
                  {angle.label}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
