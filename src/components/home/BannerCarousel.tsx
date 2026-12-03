'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const img = (id: string) => `https://images.unsplash.com/photo-${id}?q=75&w=1400&auto=format&fit=crop`;

type Slide = { href: string; kicker: string; title: [string, string]; tail: string; stops: string[]; image: string; alt: string; tint: string };

/** Cinematic tour banners: the photo on the left melts into a coloured panel with the route. */
const SLIDES: Slide[] = [
  {
    href: '/golden-triangle-tour-packages',
    kicker: 'The classic 3 to 6 day',
    title: ['Golden', 'Triangle'],
    tail: 'Private tour',
    stops: ['Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur'],
    image: img('1548013146-72479768bada'),
    alt: 'The Taj Mahal seen through a carved gateway',
    tint: '#2A0A1E',
  },
  {
    href: '/tour/same-day-agra-taj-mahal',
    kicker: 'From Delhi and back',
    title: ['Taj Mahal', 'in a Day'],
    tail: 'By car or train',
    stops: ['Delhi', 'Yamuna Expressway', 'Taj Mahal', 'Agra Fort'],
    image: img('1585135497273-1a86b09fe70e'),
    alt: 'The Taj Mahal from its gardens',
    tint: '#14233A',
  },
  {
    href: '/tour/rajasthan-royal-heritage',
    kicker: 'The grand 10 day',
    title: ['Royal', 'Rajasthan'],
    tail: 'Forts and desert',
    stops: ['Jaipur', 'Pushkar', 'Jodhpur', 'Jaisalmer'],
    image: img('1477587458883-47145ed94245'),
    alt: 'Mehrangarh Fort above Jodhpur',
    tint: '#3A1606',
  },
  {
    href: '/tour/char-dham-yatra-sacred',
    kicker: 'The sacred 12 day',
    title: ['Char Dham', 'Yatra'],
    tail: 'From Haridwar',
    stops: ['Yamunotri', 'Gangotri', 'Kedarnath', 'Badrinath'],
    image: img('1626621341517-bbf3d9990a23'),
    alt: 'Snowy Himalayan ridge in Uttarakhand',
    tint: '#0F2A2A',
  },
  {
    href: '/tour/himachal-shimla-manali-delight',
    kicker: 'The snowy 7 day',
    title: ['Himalayan', 'Escape'],
    tail: 'Shimla to Manali',
    stops: ['Shimla', 'Kullu', 'Manali', 'Solang Valley'],
    image: img('1605649487212-47bdab064df7'),
    alt: 'Mountains above Manali',
    tint: '#132A1C',
  },
  {
    href: '/tour/udaipur-lake-city',
    kicker: 'The romantic 4 day',
    title: ['City of', 'Lakes'],
    tail: 'Udaipur',
    stops: ['Lake Pichola', 'City Palace', 'Kumbhalgarh', 'Sajjangarh'],
    image: img('1615836245337-f5b9b2303f10'),
    alt: 'City Palace on Lake Pichola, Udaipur',
    tint: '#2B1A08',
  },
];

export function BannerCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = (i + SLIDES.length) % SLIDES.length;
    const slide = el.children[n] as HTMLElement | undefined;
    if (slide) el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: 'smooth' });
  }, []);

  // Which slide is centred.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIndex(Number((e.target as HTMLElement).dataset.i))),
      { root: el, threshold: 0.6 }
    );
    Array.from(el.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Gentle autoplay, paused on hover/focus, when off screen, and for reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      const r = track.current?.getBoundingClientRect();
      if (r && r.bottom > 0 && r.top < window.innerHeight) goTo(index + 1);
    }, 6000);
    return () => window.clearInterval(t);
  }, [index, paused, goTo]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured tours"
      className="py-12 md:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[5vw] md:gap-6">
        {SLIDES.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            data-i={i}
            aria-roledescription="slide"
            aria-label={`${s.title.join(' ')}: ${s.stops.join(', ')}`}
            className={`group relative block w-[90vw] shrink-0 snap-center overflow-hidden rounded-[22px] transition-[opacity,transform] duration-700 md:w-[88vw] lg:w-[min(88vw,1360px)] ${
              i === index ? 'opacity-100' : 'opacity-60 md:scale-[0.97]'
            }`}
            style={{ backgroundColor: s.tint }}
          >
            <div className="grid min-h-[420px] md:min-h-[380px] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:min-h-[440px]">
              {/* Photo, fading into the panel colour */}
              <div className="relative h-56 md:h-auto">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-[1.05]"
                />
                <span
                  className="absolute inset-0 md:hidden"
                  style={{ background: `linear-gradient(180deg, transparent 35%, ${s.tint} 100%)` }}
                />
                <span
                  className="absolute inset-0 hidden md:block"
                  style={{ background: `linear-gradient(90deg, transparent 45%, ${s.tint}B3 80%, ${s.tint} 100%)` }}
                />
              </div>

              {/* Route and title */}
              <div className="relative flex items-center gap-6 px-6 pb-8 pt-2 text-[#FFF6E8] md:px-8 md:py-10 lg:gap-10 lg:pr-12 lg:pl-4">
                <ul className="hidden shrink-0 space-y-6 xl:block">
                  {s.stops.map((st) => (
                    <li key={st} className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.32em] text-white/85">
                      {st}
                    </li>
                  ))}
                </ul>
                <div className="min-w-0 flex-1 text-right">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.4em] text-white/80 md:text-[14px]">{s.kicker}</p>
                  <p className="mt-2 font-serif text-[3rem] font-medium uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5rem]">
                    <span className="block">{s.title[0]}</span>
                    <span className="block">{s.title[1]}</span>
                  </p>
                  <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.45em] text-white/80">{s.tail}</p>
                  <p className="mt-3 text-[14px] text-white/75 xl:hidden">{s.stops.join(' · ')}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F05A28] px-5 py-2.5 text-[15px] font-semibold normal-case tracking-normal text-white transition-colors group-hover:bg-white group-hover:text-[#24061A]">
                    See the itinerary <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex gap-2" role="tablist" aria-label="Choose a banner">
          {SLIDES.map((s, i) => (
            <button
              key={s.href}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${s.title.join(' ')}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-[#F05A28]' : 'w-2.5 bg-[#E3D2D9] hover:bg-[#C9AFBC]'}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous banner"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECEF] px-4 py-2.5 text-[15px] font-semibold text-[#4A0E35] transition-colors hover:bg-[#4A0E35] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next banner"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECEF] px-4 py-2.5 text-[15px] font-semibold text-[#4A0E35] transition-colors hover:bg-[#4A0E35] hover:text-white"
          >
            Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
