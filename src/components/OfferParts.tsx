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

/** The five things every offer package includes: a heading on the left, a ruled list on the right. */
export function OfferInclusions({ title = 'Every offer package includes' }: { title?: string }) {
  return (
    <section aria-labelledby="offer-includes" className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
      <div>
        <h2 id="offer-includes" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#5C4452]">
          Your quote lists each of these, with the hotels and the car chosen for your dates.
        </p>
      </div>
      <ul className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
        {OFFER_PACKAGE_INCLUSIONS.map((i) => {
          const Icon = ICONS[i.id];
          return (
            <li key={i.id} className="flex items-start gap-4 py-4">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
              <p className="min-w-0 leading-relaxed text-[#5C4452]">
                <span className="font-semibold text-[#24131E]">{i.title}.</span> {i.text}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The tours an offer applies to, as rows with a thumbnail (like the homepage tour lists). */
export function OfferTourCards({ ids }: { ids: string[] }) {
  const tours = ids.map((id) => TOUR_PACKAGES.find((t) => t.id === id)).filter((t) => t !== undefined);
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {tours.map((t) => (
        <li key={t.id} className="border-b border-[#EADBDF]">
          <Link href={`/tour/${t.id}`} className="-mx-3 flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white">
            <img
              src={t.heroImage.replace(/w=\d+/, 'w=240')}
              alt=""
              loading="lazy"
              className="h-16 w-20 shrink-0 rounded-lg object-cover"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-snug text-[#24131E]">{t.title}</span>
              <span className="mt-0.5 block truncate text-sm text-[#735467]">{t.destinations.join(', ')}</span>
            </span>
            <span className="hidden shrink-0 text-sm text-[#5C4452] sm:block">{t.duration.replace(/\s*\(.*\)/, '')}</span>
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
    <Link href={`/offers/${offer.id}`} className="group relative block overflow-hidden rounded-2xl bg-[#24061A]">
      <img
        src={offer.image.replace('w=1600', large ? 'w=1400' : 'w=800')}
        alt={offer.imageAlt}
        loading="lazy"
        className={`w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.03] ${large ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(36,6,26,0.92)_100%)]" />
      <span className="absolute inset-x-0 bottom-0 p-5 text-white">
        <span className="block font-serif text-2xl font-semibold leading-tight">{offer.headline}</span>
        <span className="mt-1 block text-[15px] text-white/85">{offer.name}</span>
      </span>
    </Link>
  );
}
