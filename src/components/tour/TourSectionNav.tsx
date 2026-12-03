'use client';

import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

type Item = { id: string; label: string };

/**
 * Sticky in-page tabs under the site header. The tab for the section on screen is highlighted,
 * and the last button prints the page (browsers offer "Save as PDF").
 */
export function TourSectionNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [top, setTop] = useState(72);

  useEffect(() => {
    const header = document.querySelector('[data-site-sticky]');
    const measure = () => setTop(header ? Math.round(header.getBoundingClientRect().height) : 72);
    measure();
    window.addEventListener('resize', measure);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => {
      io.disconnect();
      window.removeEventListener('resize', measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.map((i) => i.id).join()]);

  return (
    <nav
      aria-label="On this page"
      style={{ top }}
      className="print:hidden sticky z-30 border-b border-[#EADBDF] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <ul className="no-scrollbar -mb-px flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {items.map((i) => (
            <li key={i.id} className="shrink-0">
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? 'location' : undefined}
                className={`block whitespace-nowrap border-b-2 px-3 py-3.5 text-[15px] font-semibold transition-colors ${
                  active === i.id ? 'border-[#F05A28] text-[#4A0E35]' : 'border-transparent text-[#735467] hover:text-[#4A0E35]'
                }`}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => window.print()}
          className="hidden shrink-0 items-center gap-2 rounded-full border border-[#E3D2D9] px-4 py-2 text-sm font-semibold text-[#4A0E35] transition-colors hover:border-[#4A0E35] sm:inline-flex"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> Itinerary PDF
        </button>
        <a
          href="#enquire"
          className="hidden shrink-0 rounded-full bg-[#F05A28] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#D9481A] md:inline-block"
        >
          Enquire now
        </a>
      </div>
    </nav>
  );
}
