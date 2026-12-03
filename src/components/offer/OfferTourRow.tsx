'use client';

import { TOUR_PACKAGES } from '../../data/toursData';
import { Carousel } from '../home/Carousel';
import { TourCard } from '../home/TourExplorer';

/** The tours an offer suits, as enquiry cards in a swipe row. */
export function OfferTourRow({ ids }: { ids: string[] }) {
  const tours = ids.map((id) => TOUR_PACKAGES.find((t) => t.id === id)).filter((t) => t !== undefined);
  return (
    <Carousel label="Tours this offer applies to" trackClassName="gap-5">
      {tours.map((t) => (
        <div key={t.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]">
          <TourCard tour={t} />
        </div>
      ))}
    </Carousel>
  );
}
