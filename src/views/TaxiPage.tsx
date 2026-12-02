import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { TAXI_FLEET } from '../data/taxiData';
import { TAXI_ROUTES } from '../data/taxiRoutesData';

const thumb = (url: string) => url.replace(/w=\d+/, 'w=320');
const agra = TAXI_ROUTES.find((r) => r.id === 'delhi-to-agra');

const HERO_POINTS = [
  'Private car and driver, never shared',
  'One way, round trip or multi-day',
  'Pickup in Delhi NCR or at Delhi Airport',
  'Tolls, parking and state taxes shown in the quote',
];

/** Answer-first FAQ, mirrored in the FAQPage JSON-LD below. Every answer restates facts from the taxi data files. */
const TAXI_FAQ: { q: string; a: string }[] = [
  {
    q: 'Can I book only a taxi from Delhi, without a tour?',
    a: 'Yes. We run outstation cabs with a driver from Delhi to Agra, Jaipur, Haridwar, Rishikesh, Shimla, Manali, Nainital and more, plus Delhi airport transfers and Tempo Travellers for groups.',
  },
  {
    q: 'Which cars can I book for an outstation cab from Delhi?',
    a: 'A sedan (Dzire, Etios or Amaze) for up to 4 passengers, a Toyota Innova Crysta or Hycross for 6 to 7, a Force Urbania for 10 to 13, a Tempo Traveller in 12, 17 or 26 seat layouts, and a Mercedes-Benz E-Class or BMW 5 Series for 3 to 4 passengers.',
  },
  {
    q: 'Do you offer one-way taxis as well as round trips?',
    a: 'Yes. You can book a one-way drop, a same-day return, or a multi-day trip where the same driver stays with you. Each route page lists the trip options for that route.',
  },
  {
    q: 'Where can the driver pick me up?',
    a: 'Anywhere in Delhi, Noida, Gurugram, Ghaziabad or Faridabad, from your hotel or home, or at Delhi Airport.',
  },
  {
    q: 'Why are there no fixed taxi fares on the website?',
    a: 'The cost changes with the trip: the car, the number of days, the total distance, tolls, state entry taxes, hill driving and driver night halts. Send your dates and pickup point and we reply with a quote that lists what is included.',
  },
  ...(agra
    ? [
        {
          q: 'How far is Agra from Delhi by taxi?',
          a: agra.answerSummary,
        },
      ]
    : []),
];

const ld = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: TAXI_FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export function TaxiPage() {
  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Hero: headline and enquiry form on the first screen */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=2000&auto=format&fit=crop"
          alt="A private SUV of the kind used for outstation taxi trips from Delhi"
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.95)_0%,rgba(74,14,53,0.85)_45%,rgba(74,14,53,0.35)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="min-w-0 text-white">
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>Taxi service from Delhi</span>
              <span className="rh-line block" style={{ '--i': 1 } as React.CSSProperties}>and outstation cabs</span>
              <span className="rh-line block" style={{ '--i': 2 } as React.CSSProperties}>with your own driver</span>
            </h1>
            <p className="rh-line mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--i': 3 } as React.CSSProperties}>
              Taxi service in Delhi for airport transfers and local trips, and outstation cabs to Agra, Jaipur, Haridwar,
              Rishikesh, Shimla, Manali and the rest of North India. Choose a sedan, a Toyota Innova Crysta, a Force
              Urbania or a 12 to 26 seat Tempo Traveller.
            </p>
            <ul
              className="rh-line mt-7 grid max-w-xl gap-x-8 gap-y-2 text-[15px] text-white/90 sm:grid-cols-2"
              style={{ '--i': 4 } as React.CSSProperties}
            >
              {HERO_POINTS.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFA000]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <LeadForm
            source="Taxi page hero form"
            trip="Taxi with driver only"
            title="Get a taxi quote"
            note="Tell us your date, pickup point and how many are travelling. We reply on WhatsApp with car options and a quote."
            className="rh-card"
          />
        </div>
      </section>

      {/* Fleet: seats and luggage side by side, no prices */}
      <section aria-labelledby="fleet-h" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="fleet-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Cars and seats: which taxi fits your group
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Every car is air-conditioned and comes with a driver. Pick by the number of people and the bags you carry;
              we can suggest the right one when you send your dates.
            </p>
          </div>

          <div className="mt-10 border-t border-[#E3D2D9]">
            <div
              aria-hidden="true"
              className="hidden gap-6 border-b border-[#E3D2D9] py-3 text-sm font-medium text-[#735467] md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,3fr)_minmax(0,3fr)]"
            >
              <span>Car</span>
              <span>Seats</span>
              <span>Luggage</span>
              <span>Best for</span>
            </div>
            <ul>
              {TAXI_FLEET.map((cab) => (
                <li
                  key={cab.id}
                  className="grid gap-4 border-b border-[#F0E4E9] py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:items-center md:gap-6"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <img src={thumb(cab.image)} alt={cab.name} loading="lazy" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-semibold leading-snug text-[#4A0E35]">{cab.name}</h3>
                      {cab.id === 'tempo-traveller' && (
                        <Link
                          href="/tempo-traveller-on-rent-delhi"
                          className="mt-1 inline-block text-sm font-semibold text-[#A53A0C] hover:underline"
                        >
                          Tempo Traveller on rent in Delhi
                        </Link>
                      )}
                    </div>
                  </div>
                  <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[15px] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,3fr)] md:gap-6">
                    <dt className="text-[#735467] md:sr-only">Seats</dt>
                    <dd className="font-semibold text-[#24131E] md:col-start-1 md:row-start-1">{cab.capacity}</dd>
                    <dt className="text-[#735467] md:sr-only">Luggage</dt>
                    <dd className="text-[#5C4452] md:col-start-2 md:row-start-1">{cab.luggage}</dd>
                    <dt className="text-[#735467] md:sr-only">Best for</dt>
                    <dd className="text-[#5C4452] md:col-start-3 md:row-start-1">{cab.idealFor}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Routes: every route page, with distance and drive time */}
      <section aria-labelledby="routes-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 id="routes-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Popular outstation taxi routes from Delhi
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              One-way, round-trip and multi-day cabs with a driver. Open a route for the stops on the way, what to see
              when you arrive, and the best time to go.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
              <Link href="/tempo-traveller-on-rent-delhi" className="whitespace-nowrap text-[#A53A0C] hover:underline">
                Tempo Traveller on rent in Delhi
              </Link>
              <Link href="/offers/free-delhi-airport-pickup" className="whitespace-nowrap text-[#A53A0C] hover:underline">
                Delhi airport pickup
              </Link>
            </div>
          </div>

          <table className="w-full text-left text-[15px]">
            <caption className="pb-3 text-left text-sm text-[#735467]">
              Approximate road distance and drive time from Delhi
            </caption>
            <thead>
              <tr className="border-b border-[#E3D2D9] text-sm text-[#735467]">
                <th scope="col" className="py-3 pr-4 font-medium">Route</th>
                <th scope="col" className="py-3 pr-4 font-medium">Distance</th>
                <th scope="col" className="py-3 font-medium">Drive time</th>
              </tr>
            </thead>
            <tbody>
              {TAXI_ROUTES.map((r) => (
                <tr key={r.id} className="border-b border-[#F0E4E9] align-top">
                  <th scope="row" className="py-3.5 pr-4 font-semibold">
                    <Link href={`/taxi/${r.id}`} className="text-[#4A0E35] hover:text-[#A53A0C] hover:underline">
                      {r.from} to {r.to} taxi
                    </Link>
                  </th>
                  <td className="py-3.5 pr-4 text-[#5C4452]">{r.distanceKm.replace('≈ ', '')}</td>
                  <td className="py-3.5 text-[#5C4452]">{r.driveTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ: mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Taxi questions before you book
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Anything else? Ask on{' '}
              <a href="https://wa.me/918527221039" className="font-semibold text-[#0F7A4D] hover:underline">
                WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {TAXI_FAQ.map((f, i) => (
              <details key={f.q} className="rh-faq group" open={i === 0}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-serif text-xl font-semibold text-[#4A0E35]">
                  {f.q}
                  <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing request on the plum band */}
      <section aria-labelledby="book-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="book-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Book a taxi from Delhi with a driver
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Send your date, pickup point and route. We reply with car options and a quote that explains tolls, state
              taxes and driver allowance. Nothing is booked until you confirm.
            </p>
          </div>
          <LeadForm source="Taxi page closing form" trip="Taxi with driver only" title="Send your taxi request" />
        </div>
      </section>
    </div>
  );
}
