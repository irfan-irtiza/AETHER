import React, { useState, useRef } from 'react';

/**
 * Tactical hover zoom magnifier lens for luxury material craftsmanship inspection
 */
export default function ImageZoomLens({ src, alt, zoomLevel = 2.4 }) {
  const [showZoom, setShowZoom] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0, bgX: 0, bgY: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();

    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;

    // Constrain to container
    const x = Math.max(0, Math.min(mouseX, width));
    const y = Math.max(0, Math.min(mouseY, height));

    // Calculate background position percentages
    const bgX = (x / width) * 100;
    const bgY = (y / height) * 100;

    setPos({ x, y, bgX, bgY });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setShowZoom(true)}
      onMouseLeave={() => setShowZoom(false)}
      onMouseMove={handleMouseMove}
      className="relative w-full h-full overflow-hidden cursor-crosshair rounded-xl select-none group"
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-center transition-transform duration-300"
        loading="lazy"
      />

      {/* Subtle hairline vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/40 via-transparent to-transparent pointer-events-none" />

      {/* Floating Tactical Magnifier Lens */}
      {showZoom && (
        <div
          className="absolute pointer-events-none w-48 h-48 rounded-full border-2 border-crimson-500/80 shadow-glow-crimson bg-no-repeat z-30 transition-opacity duration-150"
          style={{
            left: `${pos.x - 96}px`,
            top: `${pos.y - 96}px`,
            backgroundImage: `url(${src})`,
            backgroundPosition: `${pos.bgX}% ${pos.bgY}%`,
            backgroundSize: `${zoomLevel * 100}%`,
            backgroundColor: '#0A0A0C',
          }}
        >
          {/* Tactical Crosshair Marks */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-full h-[1px] bg-crimson-500" />
            <div className="h-full w-[1px] bg-crimson-500 absolute" />
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[8px] font-mono font-bold tracking-widest text-alabaster-200 bg-obsidian-900/90 px-1.5 py-0.5 rounded border border-hairline uppercase">
            {zoomLevel}X CRAFT INSPECT
          </div>
        </div>
      )}

      {/* Tactical UI Hint Chip */}
      <div className="absolute bottom-3 right-3 pointer-events-none bg-obsidian-900/85 backdrop-blur-md border border-hairline px-2.5 py-1 rounded text-[10px] font-mono text-alabaster-400 opacity-80 group-hover:opacity-0 transition-opacity">
        HOVER TO INSPECT TEXTURE
      </div>
    </div>
  );
}
