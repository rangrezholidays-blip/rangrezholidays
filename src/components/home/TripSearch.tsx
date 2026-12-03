'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { TOUR_PACKAGES } from '../../data/toursData';
import { DESTINATIONS_DATA } from '../../data/destinationsData';
import { TAXI_ROUTES } from '../../data/taxiRoutesData';

type Hit = { href: string; label: string; kind: string; terms: string };

const INDEX: Hit[] = [
  { href: '/golden-triangle-tour-packages', label: 'Golden Triangle tour packages', kind: 'Tours', terms: 'golden triangle delhi agra jaipur taj' },
  ...TOUR_PACKAGES.map((t) => ({
    href: `/tour/${t.id}`,
    label: t.title,
    kind: t.duration.replace(/\s*\(.*\)/, ''),
    terms: `${t.title} ${t.destinations.join(' ')} ${t.category}`.toLowerCase(),
  })),
  ...DESTINATIONS_DATA.map((d) => ({
    href: `/destination/${d.id}`,
    label: `${d.name} travel guide and tours`,
    kind: 'Destination',
    terms: `${d.name} ${d.state ?? ''}`.toLowerCase(),
  })),
  ...TAXI_ROUTES.map((r) => ({
    href: `/taxi/${r.id}`,
    label: `Taxi from ${r.from} to ${r.to}`,
    kind: 'Taxi',
    terms: `taxi cab car ${r.from} ${r.to}`.toLowerCase(),
  })),
  { href: '/tempo-traveller-on-rent-delhi', label: 'Tempo Traveller on rent in Delhi', kind: 'Taxi', terms: 'tempo traveller group bus van' },
];

const QUICK = [
  { href: '/golden-triangle-tour-packages', label: 'Golden Triangle' },
  { href: '/tour/same-day-agra-taj-mahal', label: 'Taj Mahal in a day' },
  { href: '/destination/rajasthan', label: 'Rajasthan' },
  { href: '/tour/char-dham-yatra-sacred', label: 'Char Dham' },
  { href: '/destination/himachal', label: 'Himachal' },
  { href: '/taxi', label: 'Taxi from Delhi' },
];

/** "Where do you want to go?" search with instant suggestions and quick links. */
export function TripSearch({ centered = false }: { centered?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);

  const hits = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return INDEX.filter((h) => words.every((w) => h.terms.includes(w) || h.label.toLowerCase().includes(w))).slice(0, 6);
  }, [q]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <div className={`relative max-w-xl ${centered ? 'mx-auto text-left' : ''}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go(hits[cursor]?.href ?? '/tours');
        }}
        className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]"
      >
        <Search className="h-5 w-5 shrink-0 text-[#735467]" aria-hidden="true" />
        <label htmlFor={`${id}-q`} className="sr-only">
          Search tours, places and taxi routes
        </label>
        <input
          id={`${id}-q`}
          role="combobox"
          aria-expanded={open && hits.length > 0}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          autoComplete="off"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setCursor(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setCursor((c) => Math.min(c + 1, hits.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setCursor((c) => Math.max(c - 1, 0));
            } else if (e.key === 'Escape') setOpen(false);
          }}
          placeholder="Try Taj Mahal, Jaipur or Kedarnath"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[16px] text-[#24131E] placeholder:text-[#8A6F7F] focus:outline-none"
        />
        <button type="submit" className="shrink-0 rounded-full bg-[#F05A28] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#D9481A]">
          Search
        </button>
      </form>

      {open && hits.length > 0 && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[#EADBDF] bg-white py-2 shadow-2xl"
        >
          {hits.map((h, i) => (
            <li key={h.href} role="option" aria-selected={i === cursor}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(h.href)}
                onMouseEnter={() => setCursor(i)}
                className={`flex w-full items-baseline justify-between gap-4 px-5 py-2.5 text-left ${i === cursor ? 'bg-[#FAF7F5]' : ''}`}
              >
                <span className="min-w-0 truncate font-semibold text-[#24131E]">{h.label}</span>
                <span className="shrink-0 text-[13px] text-[#735467]">{h.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={`mt-4 flex flex-wrap gap-2 ${centered ? 'justify-center' : ''}`}>
        {QUICK.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#4A0E35]"
          >
            {c.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
