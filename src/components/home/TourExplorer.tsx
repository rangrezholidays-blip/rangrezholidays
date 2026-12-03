'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { TOUR_PACKAGES } from '../../data/toursData';
import { useApp } from '../../lib/app-context';
import { whatsappLink } from '../../lib/site';
import type { TourPackage } from '../../types';
import { Carousel } from './Carousel';

type Filter = { id: string; label: string; match: (t: TourPackage) => boolean };

const FILTERS: Filter[] = [
  { id: 'all', label: 'All tours', match: () => true },
  { id: 'gt', label: 'Golden Triangle', match: (t) => t.category === 'golden-triangle' },
  { id: 'day', label: 'Day trips from Delhi', match: (t) => t.category === 'same-day' },
  { id: 'raj', label: 'Rajasthan', match: (t) => t.category === 'rajasthan' },
  { id: 'yatra', label: 'Yatra and pilgrimage', match: (t) => t.category === 'char-dham' || t.id === 'haridwar-rishikesh-spiritual' || t.id === 'same-day-mathura-vrindavan' },
  { id: 'hills', label: 'Himalayas and hills', match: (t) => t.category === 'himachal' || t.id === 'nainital-hill-escape' || t.id === 'mussoorie-weekend' },
  { id: 'honeymoon', label: 'Honeymoon', match: (t) => Boolean(t.travelStyles?.includes('honeymoon')) },
  { id: 'family', label: 'Family', match: (t) => Boolean(t.travelStyles?.includes('family')) },
];

const shortDuration = (d: string) => d.replace(/\s*\(.*\)/, '');
const sized = (url: string, w: number) => url.replace(/w=\d+/, `w=${w}`);

export function TourCard({ tour, priority = false }: { tour: TourPackage; priority?: boolean }) {
  const { onOpenBooking } = useApp();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EADBDF] bg-white transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(74,14,53,0.45)]">
      <Link href={`/tour/${tour.id}`} className="relative block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={sized(tour.heroImage, 720)}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          draggable={false}
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
        />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,6,26,0)_55%,rgba(36,6,26,0.55)_100%)]" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-semibold text-[#4A0E35] backdrop-blur">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {shortDuration(tour.duration)}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-[#24061A]/70 px-3 py-1 text-[13px] font-medium text-white backdrop-blur">
          {tour.tourType}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold leading-snug text-[#24131E]">
          <Link href={`/tour/${tour.id}`} className="line-clamp-2 hover:text-[#A53A0C]">
            {tour.title}
          </Link>
        </h3>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-[#735467]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="line-clamp-1">{tour.destinations.slice(0, 4).join(' · ')}</span>
        </p>
        <ul className="mt-4 space-y-1.5 text-[14px] leading-snug text-[#5C4452]">
          {tour.highlights.slice(0, 2).map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden="true" className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFA000]" />
              <span className="line-clamp-2">{h}</span>
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-5 text-[13px] text-[#735467]">Private tour · custom quote for your dates</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenBooking(tour.id)}
            className="flex-1 whitespace-nowrap rounded-full bg-[#F05A28] px-3 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#D9481A]"
          >
            Enquire
          </button>
          <Link
            href={`/tour/${tour.id}`}
            className="flex-1 whitespace-nowrap rounded-full border border-[#E3D2D9] px-3 py-2.5 text-center text-[15px] font-semibold text-[#4A0E35] transition-colors hover:border-[#4A0E35]"
          >
            Itinerary
          </Link>
          <a
            href={whatsappLink(`Hi Rangrez Holidays, I'm interested in "${tour.title}". Please share a plan and quote.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${tour.title} on WhatsApp`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#CFE6DA] text-[#0F7A4D] transition-colors hover:bg-[#0F7A4D] hover:text-white"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

/** Filter chips plus a swipeable row of tour cards. */
export function TourExplorer() {
  const [active, setActive] = useState('all');
  const tours = useMemo(() => TOUR_PACKAGES.filter(FILTERS.find((f) => f.id === active)!.match), [active]);

  return (
    <div>
      <div role="group" aria-label="Filter tours" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {FILTERS.map((f) => {
          const count = TOUR_PACKAGES.filter(f.match).length;
          const on = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[15px] font-semibold transition-colors ${
                on ? 'border-[#4A0E35] bg-[#4A0E35] text-white' : 'border-[#E3D2D9] bg-white text-[#4A0E35] hover:border-[#4A0E35]'
              }`}
            >
              {f.label}
              <span className={`ml-2 text-[13px] font-medium ${on ? 'text-white/70' : 'text-[#735467]'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8" key={active}>
        <Carousel label="Tour packages from Delhi" trackClassName="gap-5">
          {tours.map((t, i) => (
            <div key={t.id} className="rh-card-in w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]" style={{ '--i': i } as React.CSSProperties}>
              <TourCard tour={t} priority={i < 2} />
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
}
