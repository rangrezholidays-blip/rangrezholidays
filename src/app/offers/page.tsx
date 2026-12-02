import type { Metadata } from 'next';
import Link from 'next/link';
import { EnquiryCtas } from '@/components/EnquiryCtas';
import { OfferInclusions, OfferTile } from '@/components/OfferParts';
import { OFFERS } from '@/data/offersData';
import { SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const TITLE = 'India Tour Offers 2027: New Year 25% Off & Deals | Rangrez';
const DESCRIPTION =
  'India tour offers from Delhi: 25% off all tours and taxi for New Year 2027, free airport pickup, group and family deals, early-bird savings and honeymoon extras.';

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/offers', image: OFFERS[0].image });

const FAQS = [
  { q: 'How do I claim an offer?', a: 'Mention the offer when you enquire on WhatsApp, by phone or in the enquiry form. We confirm it in writing on your quote.' },
  { q: 'Can I combine two offers?', a: 'Often, yes. For example, a family booking a multi-day tour for New Year can get 25% off and free airport pickup. Ask us and we tell you what applies.' },
  { q: 'What do offer packages include?', a: 'Arrival and departure by car, hotel with meals, a taxi for the whole trip, a guide and escort, and monument entry tickets.' },
  { q: 'Why don’t you show prices?', a: 'Every trip is private and planned around your dates, hotels, vehicle and group size, so we send a personal quote, usually the same day on WhatsApp.' },
];

export default function Page() {
  const [lead, ...rest] = OFFERS;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE_URL}/offers` },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'Rangrez Holidays offers',
        itemListElement: OFFERS.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.h1, url: `${SITE_URL}/offers/${o.id}` })),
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

      {/* Lead offer: the photo and the number carry the page */}
      <section className="relative isolate overflow-hidden bg-[#24061A] text-white">
        <img src={lead.image} alt={lead.imageAlt} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-55" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24061A] via-[#24061A]/80 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="hover:underline">Home</Link> / <span>Offers</span>
          </nav>
          <h1 className="mt-6 font-serif text-3xl md:text-4xl font-bold max-w-xl leading-tight">India tour offers from Delhi</h1>
          <div className="mt-8 max-w-xl">
            <p className="font-serif font-bold leading-none text-[#FFA000] text-[5.5rem] md:text-[8rem]">25% off</p>
            <p className="mt-3 text-xl md:text-2xl font-semibold">All tours and taxi for New Year 2027</p>
            <p className="mt-2 text-white/85">Book by 31 December 2026 for travel from 20 December 2026 to 15 January 2027.</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <EnquiryCtas topic="New Year offer: 25% off" />
            </div>
            <Link href={`/offers/${lead.id}`} className="mt-5 inline-block text-sm font-semibold underline underline-offset-4 hover:text-[#FFA000]">
              See what the New Year offer includes
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <section aria-labelledby="more-offers">
          <h2 id="more-offers" className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">More ways to save</h2>
          <p className="mt-2 text-[#5C4452] max-w-2xl">Each offer is confirmed in writing on your quote. Most can be combined.</p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((o) => (
              <li key={o.id}>
                <OfferTile offer={o} />
                <p className="mt-3 text-sm text-[#5C4452] leading-relaxed">{o.intro}</p>
              </li>
            ))}
          </ul>
        </section>

        <OfferInclusions />

        <section className="grid gap-8 md:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Offer questions</h2>
            <p className="mt-2 text-[#5C4452]">Still unsure which offer fits? Send us your dates and we will tell you.</p>
            <EnquiryCtas topic="Tour offer" variant="light" className="mt-5" />
          </div>
          <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {FAQS.map((f) => (
              <details key={f.q} className="py-4 group">
                <summary className="cursor-pointer font-semibold text-[#4A0E35]">{f.q}</summary>
                <p className="mt-2 text-[#5C4452] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="text-xs text-[#735467]">
          Offers apply to new bookings, are subject to availability and are confirmed in writing on your quote.
        </p>
      </div>
    </div>
  );
}
