import Link from 'next/link';
import { Car, Hotel, MapPinned, UserRound, Ticket } from 'lucide-react';
import { OFFER_PACKAGE_INCLUSIONS, OFFERS, type Offer, type OfferInclusion } from '@/data/offersData';
import { TOUR_PACKAGES } from '@/data/toursData';

const ICONS: Record<OfferInclusion, typeof Car> = {
  transfers: Car,
  hotel: Hotel,
  taxi: MapPinned,
  guide: UserRound,
  entries: Ticket,
};

/** The five things every offer package includes, as one horizontal strip. */
export function OfferInclusions({ title = 'Every offer package includes' }: { title?: string }) {
  return (
    <section aria-labelledby="offer-includes" className="rounded-2xl bg-[#24061A] text-white px-6 py-8 md:px-10">
      <h2 id="offer-includes" className="font-serif text-2xl md:text-3xl font-bold">
        {title}
      </h2>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {OFFER_PACKAGE_INCLUSIONS.map((i) => {
          const Icon = ICONS[i.id];
          return (
            <li key={i.id} className="lg:border-l lg:border-white/15 lg:pl-5 first:lg:border-l-0 first:lg:pl-0">
              <Icon className="w-6 h-6 text-[#FFA000]" aria-hidden="true" />
              <p className="mt-3 font-semibold">{i.title}</p>
              <p className="mt-1 text-sm text-white/75 leading-relaxed">{i.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Photo-led cards for the tours an offer applies to. */
export function OfferTourCards({ ids }: { ids: string[] }) {
  const tours = ids.map((id) => TOUR_PACKAGES.find((t) => t.id === id)).filter((t) => t !== undefined);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((t) => (
        <li key={t.id}>
          <Link href={`/tour/${t.id}`} className="group block overflow-hidden rounded-2xl bg-white border border-[#EADBDF] focus-visible:outline-2 focus-visible:outline-[#F05A28]">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={t.heroImage.replace('w=1600', 'w=800')}
                alt={t.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[#735467]">{t.duration}</p>
              <h3 className="mt-1 font-serif text-lg font-bold text-[#4A0E35] leading-snug">{t.title}</h3>
              <p className="mt-2 text-sm text-[#5C4452] line-clamp-2">{t.destinations.join(', ')}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Photo tiles linking to the other offers. */
export function OtherOffers({ current }: { current?: string }) {
  const list = OFFERS.filter((o) => o.id !== current);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((o) => (
        <li key={o.id}>
          <OfferTile offer={o} />
        </li>
      ))}
    </ul>
  );
}

export function OfferTile({ offer, large = false }: { offer: Offer; large?: boolean }) {
  return (
    <Link
      href={`/offers/${offer.id}`}
      className="group relative block overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A28]"
    >
      <img
        src={offer.image.replace('w=1600', large ? 'w=1400' : 'w=800')}
        alt={offer.imageAlt}
        loading="lazy"
        className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${large ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#24061A]/90 via-[#24061A]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="font-serif text-2xl font-bold leading-tight">{offer.headline}</p>
        <p className="mt-1 text-sm text-white/85">{offer.name}</p>
      </div>
    </Link>
  );
}
