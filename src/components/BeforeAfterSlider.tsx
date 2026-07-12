"use client";

import React, { useState, useRef } from "react";
import { MoveHorizontal, Sparkles } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Raw Concrete / Before",
  afterLabel = "Little Ray Warm Modular / After",
  title,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-stone-200 bg-stone-900 select-none group">
      {title && (
        <div className="absolute top-4 left-4 z-20 rounded-full bg-stone-900/80 px-4 py-1.5 text-xs font-serif font-bold text-amber-100 backdrop-blur-md border border-amber-500/30 flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          {title}
        </div>
      )}

      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] sm:aspect-[21/9] cursor-ew-resize overflow-hidden"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
        onClick={(e) => handleMove(e.clientX)}
      >
        {/* After Image (Background full width) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        />
        <div className="absolute bottom-4 right-4 z-10 rounded-full bg-stone-900/80 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md border border-amber-500/30">
          {afterLabel}
        </div>

        {/* Before Image (Cropped via clip-path) */}
        <div
          className="absolute inset-0 h-full overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="absolute inset-0 h-full w-full object-cover max-w-none pointer-events-none"
            style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : "1000px" }}
          />
          <div className="absolute bottom-4 left-4 z-10 rounded-full bg-stone-900/80 px-3 py-1 text-xs font-semibold text-stone-300 backdrop-blur-md border border-stone-700">
            {beforeLabel}
          </div>
        </div>

        {/* Vertical Divider & Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-1 bg-gradient-to-b from-amber-500 via-amber-300 to-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.8)] pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 border-2 border-amber-400 text-amber-300 shadow-xl transition-transform group-hover:scale-110">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
