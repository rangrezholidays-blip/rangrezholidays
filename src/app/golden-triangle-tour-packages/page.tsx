import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { TOUR_PACKAGES } from '@/data/toursData';
import { SITE_URL, PAGE_KEYWORDS } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const PATH = '/golden-triangle-tour-packages';
const TITLE = 'Golden Triangle Tour Packages: 3, 4, 5 & 6 Days | Rangrez';
const DESCRIPTION =
  'Golden Triangle tour packages from Delhi: 3, 4, 5 and 6-day private tours of Delhi, Agra and Jaipur by car with driver, guides and hotels. Compare and enquire.';
const TRIP = 'Golden Triangle (Delhi, Agra, Jaipur)';

const img = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, image: img('1564507592333-c60657eea523', 1600), keywords: PAGE_KEYWORDS.goldenTriangle });

const CITIES = [
  { name: 'Delhi', note: 'Mughal tombs, Old Delhi bazaars, India Gate', src: img('1587474260584-136574528ed5'), alt: 'India Gate in New Delhi at dusk' },
  { name: 'Agra', note: 'The Taj Mahal and Agra Fort', src: img('1564507592333-c60657eea523'), alt: 'The Taj Mahal and its reflecting pool' },
  { name: 'Jaipur', note: 'Amber Fort, Hawa Mahal, City Palace', src: img('1477587458883-47145ed94245'), alt: 'Decorated horses outside Hawa Mahal in Jaipur' },
];

const VARIANTS = [
  { id: 'golden-triangle-tour-3-days', days: '3 days', best: 'A long weekend or short stopover. Busy, with long drives.' },
  { id: 'golden-triangle-tour-4-days', days: '4 days', best: 'A night in each city, sunrise at the Taj, Fatehpur Sikri.' },
  { id: 'golden-triangle-tour-4-nights-5-days', days: '5 days', best: 'The most popular length: two nights in Jaipur, no rushing.' },
  { id: 'golden-triangle-classic', days: '6 days', best: 'The relaxed version, with extras like Old Delhi by rickshaw.' },
];

const INCLUDES = [
  'Private AC car with driver for the whole trip',
  'Pickup and drop at Delhi airport, station or hotel',
  'Fuel, tolls, parking and driver allowance',
  'Licensed guides at the Taj Mahal, Agra Fort, Amber Fort and Delhi monuments',
  'Hotels of your chosen category with breakfast',
];

const DISTANCES = [
  ['Delhi to Agra', 'about 230 km', '3.5–4 h'],
  ['Agra to Jaipur', 'about 240 km', '4.5–5 h'],
  ['Jaipur to Delhi', 'about 280 km', '5–6 h'],
];

const FAQS = [
  { q: 'What is the Golden Triangle tour?', a: 'A tour of Delhi, Agra and Jaipur, the three most visited cities in North India. They form a triangle on the map, each 3.5 to 6 hours apart by road.' },
  { q: 'How many days do I need for the Golden Triangle?', a: 'Five days (4 nights) is ideal for a first visit. It can be done in 3 days if you are short of time, or stretched to 6 or 7 days with Ranthambore, Udaipur or Varanasi.' },
  { q: 'What is included in a Golden Triangle tour package?', a: 'A private AC car with driver for the whole trip, fuel, tolls and parking, licensed guides at the main monuments, and hotels with breakfast. Monument tickets can be added.' },
  { q: 'When is the best time for a Golden Triangle tour?', a: 'October to March, when days are dry and around 20–30°C. Avoid May and June, when temperatures pass 40°C. The Taj Mahal is closed every Friday.' },
  { q: 'How much does a Golden Triangle tour package cost?', a: 'It depends on the number of days, hotel category, vehicle and group size. Send us your dates and we reply with an itemised quote, usually the same day.' },
];

const line = (i: number) => ({ '--i': i }) as React.CSSProperties;
const textLink = 'font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]';

export default function Page() {
  const tours = VARIANTS.map((v) => ({ ...v, tour: TOUR_PACKAGES.find((t) => t.id === v.id)! }));
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Tours', item: `${SITE_URL}/tours` },
          { '@type': 'ListItem', position: 3, name: 'Golden Triangle Tour Packages', item: `${SITE_URL}${PATH}` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Golden Triangle tour packages',
        itemListElement: tours.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'TouristTrip',
            name: t.tour.title,
            url: `${SITE_URL}/tour/${t.id}`,
            description: t.tour.tagline,
            image: t.tour.heroImage,
            touristType: 'Private tour',
          },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Hero: headline and the three cities on the left, the enquiry form on the right.
          On small screens the form comes straight after the intro, before the photos. */}
      <section className="border-b border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-16 lg:gap-y-10 lg:px-8 lg:pb-20">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm text-[#735467]">
              <Link href="/" className="hover:underline">Home</Link> / <Link href="/tours" className="hover:underline">Tours</Link> /{' '}
              <span>Golden Triangle</span>
            </nav>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] text-[#4A0E35] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={line(0)}>Golden Triangle</span>{' '}
              <span className="rh-line block" style={line(1)}>tour packages</span>
            </h1>
            <p className="rh-line mt-6 max-w-xl text-lg leading-relaxed text-[#5C4452]" style={line(2)}>
              Private tours of Delhi, Agra and Jaipur in 3, 4, 5 or 6 days, with your own car and driver, licensed
              guides and hotels you choose. Every tour starts and ends in Delhi, with pickup at the airport or your hotel.
            </p>
            <p className="rh-line mt-4 text-[15px] text-[#5C4452]" style={line(3)}>
              New Year 2027:{' '}
              <Link href="/offers/new-year-tour-offer" className={textLink}>25% off all tours</Link>, book by 31 December 2026.
            </p>
          </div>

          <LeadForm
            source="Golden Triangle landing page"
            trip={TRIP}
            className="rh-card border border-[#EADBDF] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          />

          {/* The triangle: one photo per city */}
          <ul className="grid min-w-0 grid-cols-3 gap-3 sm:gap-4 lg:col-start-1 lg:row-start-2">
            {CITIES.map((c, i) => (
              <li key={c.name} className={i === 1 ? 'lg:-translate-y-4' : ''}>
                <img
                  src={c.src}
                  alt={c.alt}
                  className="aspect-[3/4] w-full rounded-xl object-cover"
                  fetchPriority={i === 1 ? 'high' : 'auto'}
                />
                <p className="mt-2 font-serif text-lg font-semibold text-[#4A0E35] sm:text-xl">{c.name}</p>
                <p className="text-[13px] leading-snug text-[#735467] sm:text-sm">{c.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Length comparison */}
      <section aria-labelledby="compare" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="compare" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Choose your length
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
            All four cover the same three cities. More days means shorter drives and more time at each sight.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map(({ id, days, best, tour }) => (
            <li key={id}>
              <Link href={`/tour/${id}`} className="group block">
                <span className="relative block overflow-hidden rounded-2xl">
                  <img
                    src={tour.heroImage.replace('w=1600', 'w=800')}
                    alt={tour.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-4 block font-serif text-3xl font-semibold leading-none text-[#4A0E35]">{days}</span>
                <span className="mt-2 block text-sm text-[#735467]">{tour.duration}</span>
                <span className="mt-1 block font-semibold leading-snug text-[#24131E] group-hover:text-[#A53A0C] group-hover:underline">
                  {tour.title}
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-[#5C4452]">{best}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Inclusions and the distances table */}
      <section className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">What every package includes</h2>
            <ul className="mt-8 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {INCLUDES.map((t) => (
                <li key={t} className="flex items-start gap-3 py-3.5 leading-relaxed text-[#5C4452]">
                  <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#A53A0C]" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] leading-relaxed text-[#5C4452]">
              Want monument tickets and meals included too? Our <Link href="/offers" className={textLink}>offer packages</Link> include them.
            </p>
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">Distances and drive times</h2>
            <table className="mt-8 w-full text-left text-[15px]">
              <caption className="sr-only">Golden Triangle distances and drive times by road</caption>
              <thead>
                <tr className="border-b border-[#E3D2D9] text-sm text-[#735467]">
                  <th scope="col" className="py-3 pr-4 font-medium">Route</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Distance</th>
                  <th scope="col" className="py-3 font-medium">Drive</th>
                </tr>
              </thead>
              <tbody className="text-[#5C4452]">
                {DISTANCES.map(([r, d, t]) => (
                  <tr key={r} className="border-b border-[#F0E4E9]">
                    <th scope="row" className="py-3.5 pr-4 font-semibold text-[#4A0E35]">{r}</th>
                    <td className="py-3.5 pr-4">{d}</td>
                    <td className="whitespace-nowrap py-3.5">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-[15px] leading-relaxed text-[#5C4452]">
              Planning the days yourself? Read our{' '}
              <Link href="/blog/golden-triangle-tour-itinerary" className={textLink}>Golden Triangle itinerary guide</Link>{' '}
              or the <Link href="/blog/same-day-agra-taj-mahal-tour-from-delhi" className={textLink}>same day Agra tour</Link> if you only have one day.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ, mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
        <div>
          <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Golden Triangle questions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
            Tell us your dates and how many are travelling, and we will suggest the right length.
          </p>
        </div>
        <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
          {FAQS.map((f, i) => (
            <details key={f.q} className="rh-faq group" open={i === 0}>
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-serif text-xl font-semibold text-[#4A0E35]">
                {f.q}
                <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
              </summary>
              <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing request on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Not sure between 4 and 5 days? Send your dates.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              We suggest the right length for your dates, then send a day-by-day plan with hotels, car and guides to your
              WhatsApp. Nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source="Golden Triangle closing form" trip={TRIP} title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
