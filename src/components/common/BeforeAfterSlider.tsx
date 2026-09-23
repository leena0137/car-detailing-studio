import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  servicePerformed?: string;
  vehicleType?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeAlt = 'Before vehicle detailing',
  afterAlt = 'After vehicle detailing',
  servicePerformed = 'Multi-Stage Paint Correction & 9H Ceramic Coating',
  vehicleType = 'Porsche 911 GT3 RS',
}) => {
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage 0-100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clamped = Math.max(0, Math.min(x, rect.width));
    const percent = (clamped / rect.width) * 100;
    setSliderPos(percent);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const stopDragging = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', stopDragging);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', stopDragging);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stopDragging);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, stopDragging]);

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Detail header tag */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-900 text-white">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            {servicePerformed}
          </span>
          <span className="text-xs font-medium text-neutral-500">
            Vehicle: <strong className="text-neutral-800">{vehicleType}</strong>
          </span>
        </div>
        <div className="text-xs text-neutral-500 font-medium flex items-center gap-1.5">
          <MoveHorizontal className="w-4 h-4 text-neutral-400" />
          <span>Drag slider to compare reflection</span>
        </div>
      </div>

      {/* Main image container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] sm:aspect-[21/10] rounded-2xl overflow-hidden shadow-xl border border-neutral-200 select-none bg-neutral-100 cursor-ew-resize"
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
      >
        {/* AFTER Image (Full background) */}
        <img
          src={afterImage}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* BEFORE Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{
              width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
              height: '100%',
            }}
          />
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          <span className="px-3 py-1 rounded-md text-xs font-bold tracking-wider uppercase bg-neutral-900/80 text-white backdrop-blur-md border border-white/10 shadow-sm">
            Before • Swirl & Oxidation
          </span>
        </div>

        <div className="absolute top-4 right-4 z-20 pointer-events-none">
          <span className="px-3 py-1 rounded-md text-xs font-bold tracking-wider uppercase bg-amber-500/90 text-neutral-950 font-bold backdrop-blur-md shadow-sm">
            After • 9H Ceramic Reflection
          </span>
        </div>

        {/* Slider Divider Line */}
        <div
          className="absolute top-0 bottom-0 z-30 pointer-events-none transition-transform"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute inset-y-0 -left-[1px] w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" />

          {/* Central Handle */}
          <div className="absolute top-1/2 -left-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 shadow-2xl flex items-center justify-center border border-neutral-200">
            <MoveHorizontal className="w-4 h-4 text-neutral-800" />
          </div>
        </div>
      </div>
    </div>
  );
};
