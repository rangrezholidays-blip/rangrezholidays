'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
  /** Accessible name for the scrolling list, e.g. "Tour packages". */
  label: string;
  children: React.ReactNode;
  /** Extra classes on the scrolling track (gap, padding). */
  trackClassName?: string;
  /** Dark band styling for the arrow buttons. */
  dark?: boolean;
};

/**
 * Native swipe/scroll-snap row with previous/next buttons and a progress line.
 * Works with touch, trackpad, keyboard (Tab into cards) and mouse drag.
 */
export function Carousel({ label, children, trackClassName = '', dark = false }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > max - 8);
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, children]);

  // Mouse drag to scroll (touch already swipes natively).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5 && !moved) {
        moved = true;
        el.style.scrollSnapType = 'none';
        el.style.cursor = 'grabbing';
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.style.scrollSnapType = '';
      el.style.cursor = '';
    };
    // A drag should not also follow the link under the cursor.
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const btn = dark
    ? 'border-white/25 text-white hover:bg-white hover:text-[#24061A]'
    : 'border-[#E3D2D9] text-[#4A0E35] hover:bg-[#4A0E35] hover:text-white';

  return (
    <div>
      <div
        ref={track}
        onScroll={measure}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={`no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8 ${trackClassName}`}
      >
        {children}
      </div>
      <div className="mt-6 flex items-center gap-5">
        <div className={`relative h-[2px] flex-1 overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-[#EADBDF]'}`}>
          <span
            className="absolute inset-y-0 left-0 w-full origin-left bg-[#F05A28] transition-transform duration-300"
            style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label="Previous"
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors disabled:opacity-35 disabled:hover:bg-transparent ${btn} ${dark ? 'disabled:hover:text-white' : 'disabled:hover:text-[#4A0E35]'}`}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label="Next"
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors disabled:opacity-35 disabled:hover:bg-transparent ${btn} ${dark ? 'disabled:hover:text-white' : 'disabled:hover:text-[#4A0E35]'}`}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
