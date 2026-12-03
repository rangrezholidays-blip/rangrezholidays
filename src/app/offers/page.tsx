import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { OfferInclusions, OfferTile } from '@/components/OfferParts';
import { OFFERS } from '@/data/offersData';
import { OfferCountdown } from '@/components/offer/OfferCountdown';
import { SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const TITLE = 'India Tour Offers 2027: New Year 25% Off & Deals | Rangrez';
const DESCRIPTION =
  'India tour offers from Delhi: 25% off all tours and taxi for New Year 2027, free airport pickup, group and family deals, early-bird savings and honeymoon extras.';

export const metadata: Metadata = {
  ...buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/offers', image: OFFERS[0].image }),
  keywords: ['india tour offers', 'tour package offers from delhi', 'new year tour offer 2027', 'india holiday deals', 'tour offers delhi', 'travel offers india'],
};

const FAQS = [
  { q: 'How do I claim an offer?', a: 'Mention the offer when you enquire on WhatsApp, by phone or in the enquiry form. We confirm it in writing on your quote.' },
  { q: 'Can I combine two offers?', a: 'Often, yes. For example, a family booking a multi-day tour for New Year can get 25% off and free airport pickup. Ask us and we tell you what applies.' },
  { q: 'What do offer packages include?', a: 'Arrival and departure by car, hotel with meals, a taxi for the whole trip, a guide and escort, and monument entry tickets.' },
  { q: 'Why don’t you show prices?', a: 'Every trip is private and planned around your dates, hotels, vehicle and group size, so we send a personal quote, usually the same day on WhatsApp.' },
];

const line = (i: number) => ({ '--i': i }) as React.CSSProperties;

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

      {/* Hero: the lead offer on the left, the enquiry form on the right */}
      <section data-anim="hero-parallax" className="relative isolate overflow-hidden bg-[#24061A]">
        <div data-hero-media className="absolute -top-[7%] left-0 -z-10 h-[115%] w-full">
          <img src={lead.image} alt={lead.imageAlt} fetchPriority="high" className="rh-photo h-full w-full object-cover" />
        </div>
        <div aria-hidden="true" className="rh-glow absolute -left-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#F05A28]/25 blur-3xl" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.94)_0%,rgba(74,14,53,0.84)_45%,rgba(74,14,53,0.35)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20">
          <div className="min-w-0 text-white">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70">
              <Link href="/" className="hover:text-white hover:underline">Home</Link> / <span>Offers</span>
            </nav>
            <h1 className="rh-line mt-6 max-w-xl font-serif text-4xl font-semibold leading-[1.05] md:text-5xl" style={line(0)}>
              India tour offers from Delhi
            </h1>
            <p className="rh-line rh-shine mt-8 font-serif text-[5rem] font-bold leading-none md:text-[7.5rem]" style={line(1)}>
              25% off
            </p>
            <p className="rh-line mt-3 font-serif text-2xl font-semibold md:text-3xl" style={line(2)}>
              All tours and taxi for New Year 2027
            </p>
            <p className="rh-line mt-3 max-w-xl text-lg leading-relaxed text-white/85" style={line(3)}>
              Book by 31 December 2026 for travel from 20 December 2026 to 15 January 2027.
            </p>
            {lead.expires && (
              <div className="rh-line mt-6" style={line(4)}>
                <p className="mb-2.5 text-[15px] font-semibold text-[#FFB547]">Offer ends in</p>
                <OfferCountdown expires={lead.expires} />
              </div>
            )}
            <Link
              href={`/offers/${lead.id}`}
              className="rh-line mt-6 inline-block text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-[#FFA000]"
              style={line(4)}
            >
              See what the New Year offer includes
            </Link>
          </div>

          <LeadForm
            source={`Offer page: ${lead.id}`}
            trip={lead.name}
            title="Claim 25% off your trip"
            note="Send your dates and group size. We reply with a quote showing the offer, usually the same day."
            className="rh-card"
          />
        </div>
      </section>

      {/* The other offers as photo tiles */}
      <section aria-labelledby="more-offers" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="more-offers" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            More ways to save
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">Each offer is confirmed in writing on your quote. Most can be combined.</p>
        </div>
        <ul data-anim="stagger" className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((o) => (
            <li key={o.id}>
              <OfferTile offer={o} />
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C4452]">{o.intro}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <OfferInclusions />
        </div>
      </div>

      {/* FAQ, mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
        <div>
          <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Offer questions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">Still unsure which offer fits? Send us your dates and we will tell you.</p>
        </div>
        <div>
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
          <p className="mt-6 text-sm text-[#735467]">
            Offers apply to new bookings, are subject to availability and are confirmed in writing on your quote.
          </p>
        </div>
      </section>

      {/* Closing request on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Tell us your dates. We apply the offers that fit.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Pick a trip, or choose “Not sure yet” and we suggest one. Your quote shows every offer that applies, in
              writing, before you pay anything.
            </p>
          </div>
          <LeadForm source="Offers page closing form" title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
