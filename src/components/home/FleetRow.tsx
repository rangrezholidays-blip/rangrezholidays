'use client';

import { Briefcase, Users } from 'lucide-react';
import { TAXI_FLEET } from '../../data/taxiData';
import { useApp } from '../../lib/app-context';
import { Carousel } from './Carousel';

/** The cars we run, each with a one-tap enquiry prefilled with that vehicle. */
export function FleetRow() {
  const { onBookTaxi } = useApp();
  return (
    <Carousel label="Our cars and Tempo Travellers" trackClassName="gap-5">
      {TAXI_FLEET.map((v) => (
        <article
          key={v.id}
          className="group flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#EADBDF] bg-[#FAF7F5] sm:w-[45%] lg:w-[31%]"
        >
          <div className="overflow-hidden">
            <img
              src={v.image.replace(/w=\d+/, 'w=720')}
              alt={v.name}
              loading="lazy"
              draggable={false}
              className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-serif text-xl font-semibold leading-snug text-[#24131E]">{v.name}</h3>
            <dl className="mt-3 space-y-1.5 text-[14px] text-[#5C4452]">
              <div className="flex items-start gap-2">
                <dt><Users className="mt-0.5 h-4 w-4 text-[#A53A0C]" aria-label="Seats" /></dt>
                <dd>{v.capacity}</dd>
              </div>
              <div className="flex items-start gap-2">
                <dt><Briefcase className="mt-0.5 h-4 w-4 text-[#A53A0C]" aria-label="Luggage" /></dt>
                <dd>{v.luggage}</dd>
              </div>
            </dl>
            <p className="mt-3 line-clamp-2 text-[14px] leading-snug text-[#735467]">Best for: {v.idealFor}</p>
            <div className="mt-auto pt-5">
              <button
                type="button"
                onClick={() => onBookTaxi(v)}
                className="w-full rounded-full border border-[#4A0E35] px-4 py-2.5 text-[15px] font-semibold text-[#4A0E35] transition-colors hover:bg-[#4A0E35] hover:text-white"
              >
                Get a quote for this car
              </button>
            </div>
          </div>
        </article>
      ))}
    </Carousel>
  );
}
