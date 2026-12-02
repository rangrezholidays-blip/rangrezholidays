import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { EnquiryCtas } from '@/components/EnquiryCtas';
import { TOUR_PACKAGES } from '@/data/toursData';
import { SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const PATH = '/golden-triangle-tour-packages';
const TITLE = 'Golden Triangle Tour Packages: 3, 4, 5 & 6 Days | Rangrez';
const DESCRIPTION =
  'Golden Triangle tour packages from Delhi: 3, 4, 5 and 6-day private tours of Delhi, Agra and Jaipur by car with driver, guides and hotels. Compare and enquire.';

const img = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, image: img('1564507592333-c60657eea523', 1600) });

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

const FAQS = [
  { q: 'What is the Golden Triangle tour?', a: 'A tour of Delhi, Agra and Jaipur, the three most visited cities in North India. They form a triangle on the map, each 3.5 to 6 hours apart by road.' },
  { q: 'How many days do I need for the Golden Triangle?', a: 'Five days (4 nights) is ideal for a first visit. It can be done in 3 days if you are short of time, or stretched to 6 or 7 days with Ranthambore, Udaipur or Varanasi.' },
  { q: 'What is included in a Golden Triangle tour package?', a: 'A private AC car with driver for the whole trip, fuel, tolls and parking, licensed guides at the main monuments, and hotels with breakfast. Monument tickets can be added.' },
  { q: 'When is the best time for a Golden Triangle tour?', a: 'October to March, when days are dry and around 20–30°C. Avoid May and June, when temperatures pass 40°C. The Taj Mahal is closed every Friday.' },
  { q: 'How much does a Golden Triangle tour package cost?', a: 'It depends on the number of days, hotel category, vehicle and group size. Send us your dates and we reply with an itemised quote, usually the same day.' },
];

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

      <section className="bg-white border-b border-[#EADBDF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-12">
          <nav aria-label="Breadcrumb" className="text-sm text-[#735467]">
            <Link href="/" className="hover:underline">Home</Link> / <Link href="/tours" className="hover:underline">Tours</Link> /{' '}
            <span>Golden Triangle</span>
          </nav>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.1fr] items-end">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#4A0E35] leading-[1.1]">Golden Triangle tour packages</h1>
              <p className="mt-5 text-lg text-[#5C4452] leading-relaxed max-w-xl">
                Private tours of Delhi, Agra and Jaipur in 3, 4, 5 or 6 days, with your own car and driver, licensed
                guides and hotels you choose. Every tour starts and ends in Delhi, with pickup at the airport or your hotel.
              </p>
              <EnquiryCtas topic="Golden Triangle tour package" variant="light" className="mt-7" />
              <p className="mt-4 text-sm text-[#5C4452]">
                New Year 2027: <Link href="/offers/new-year-tour-offer" className="font-semibold text-[#A53A0C] underline underline-offset-2">25% off all tours</Link>, book by 31 December 2026.
              </p>
            </div>
            {/* The triangle: one photo per city */}
            <ul className="grid grid-cols-3 gap-3">
              {CITIES.map((c, i) => (
                <li key={c.name} className={i === 1 ? 'lg:-translate-y-6' : ''}>
                  <img src={c.src} alt={c.alt} className="w-full aspect-[3/4] object-cover rounded-xl" fetchPriority={i === 1 ? 'high' : 'auto'} />
                  <p className="mt-2 font-serif text-lg font-bold text-[#4A0E35]">{c.name}</p>
                  <p className="text-xs text-[#735467] leading-snug">{c.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <section aria-labelledby="compare">
          <h2 id="compare" className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Choose your length</h2>
          <p className="mt-2 text-[#5C4452] max-w-2xl">All four cover the same three cities. More days means shorter drives and more time at each sight.</p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map(({ id, days, best, tour }) => (
              <li key={id}>
                <Link href={`/tour/${id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-[#EADBDF] focus-visible:outline-2 focus-visible:outline-[#F05A28]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={tour.heroImage.replace('w=1600', 'w=800')} alt={tour.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                    <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-sm font-bold text-[#4A0E35]">{days}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold text-[#735467]">{tour.duration}</p>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#4A0E35] leading-snug">{tour.title}</h3>
                    <p className="mt-2 text-sm text-[#5C4452] leading-relaxed">{best}</p>
                    <span className="mt-auto pt-4 text-sm font-semibold text-[#A53A0C] group-hover:underline">See day-by-day plan</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-10 md:grid-cols-2 items-start">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">What every package includes</h2>
            <ul className="mt-5 space-y-3">
              {[
                'Private AC car with driver for the whole trip',
                'Pickup and drop at Delhi airport, station or hotel',
                'Fuel, tolls, parking and driver allowance',
                'Licensed guides at the Taj Mahal, Agra Fort, Amber Fort and Delhi monuments',
                'Hotels of your chosen category with breakfast',
              ].map((t) => (
                <li key={t} className="flex gap-3 text-[#5C4452]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[#5C4452]">
              Want monument tickets and meals included too? Our{' '}
              <Link href="/offers" className="font-semibold text-[#A53A0C] underline underline-offset-2">offer packages</Link> include them.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Distances and drive times</h2>
            <table className="mt-5 w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#EADBDF] text-[#4A0E35]">
                  <th scope="col" className="py-2 pr-4">Route</th>
                  <th scope="col" className="py-2 pr-4">Distance</th>
                  <th scope="col" className="py-2">Drive</th>
                </tr>
              </thead>
              <tbody className="text-[#5C4452]">
                {[
                  ['Delhi to Agra', 'about 230 km', '3.5–4 h'],
                  ['Agra to Jaipur', 'about 240 km', '4.5–5 h'],
                  ['Jaipur to Delhi', 'about 280 km', '5–6 h'],
                ].map(([r, d, t]) => (
                  <tr key={r} className="border-b border-[#F0E6EC]">
                    <td className="py-2 pr-4 font-semibold">{r}</td>
                    <td className="py-2 pr-4">{d}</td>
                    <td className="py-2">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-[#5C4452]">
              Planning the days yourself? Read our{' '}
              <a href="/blog/golden-triangle-tour-itinerary" className="font-semibold text-[#A53A0C] underline underline-offset-2">Golden Triangle itinerary guide</a>{' '}
              or the <a href="/blog/same-day-agra-taj-mahal-tour-from-delhi" className="font-semibold text-[#A53A0C] underline underline-offset-2">same day Agra tour</a> if you only have one day.
            </p>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Golden Triangle questions</h2>
            <p className="mt-2 text-[#5C4452]">Tell us your dates and how many are travelling, and we will suggest the right length.</p>
            <EnquiryCtas topic="Golden Triangle tour package" variant="light" className="mt-5" />
          </div>
          <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {FAQS.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-semibold text-[#4A0E35]">{f.q}</summary>
                <p className="mt-2 text-[#5C4452] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
