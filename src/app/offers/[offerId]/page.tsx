import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { OfferInclusions, OfferTourCards, OtherOffers } from '@/components/OfferParts';
import { OFFERS, getOffer } from '@/data/offersData';
import { SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return OFFERS.map((o) => ({ offerId: o.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ offerId: string }> }): Promise<Metadata> {
  const { offerId } = await params;
  const o = getOffer(offerId);
  if (!o) return {};
  return buildMetadata({ title: o.seoTitle, description: o.metaDescription, path: `/offers/${o.id}`, image: o.image });
}

const line = (i: number) => ({ '--i': i }) as React.CSSProperties;

export default async function Page({ params }: { params: Promise<{ offerId: string }> }) {
  const { offerId } = await params;
  const o = getOffer(offerId)!;
  const url = `${SITE_URL}/offers/${o.id}`;
  const source = `Offer page: ${o.id}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE_URL}/offers` },
          { '@type': 'ListItem', position: 3, name: o.h1, item: url },
        ],
      },
      {
        '@type': 'WebPage',
        name: o.h1,
        url,
        description: o.metaDescription,
        primaryImageOfPage: o.image,
        ...(o.expires ? { expires: o.expires } : {}),
      },
      {
        '@type': 'FAQPage',
        mainEntity: o.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Hero: the offer and its facts on the left, the enquiry form on the right */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src={o.image}
          alt={o.imageAlt}
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.95)_0%,rgba(74,14,53,0.86)_50%,rgba(74,14,53,0.4)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20">
          <div className="min-w-0 text-white">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70">
              <Link href="/" className="hover:text-white hover:underline">Home</Link> /{' '}
              <Link href="/offers" className="hover:text-white hover:underline">Offers</Link> / <span>{o.name}</span>
            </nav>
            <p className="rh-line mt-6 font-serif text-5xl font-semibold leading-none text-[#FFA000] md:text-7xl" style={line(0)}>
              {o.headline}
            </p>
            <h1 className="rh-line mt-5 max-w-2xl font-serif text-3xl font-semibold leading-[1.1] md:text-4xl lg:text-5xl" style={line(1)}>
              {o.h1}
            </h1>
            <p className="rh-line mt-5 max-w-xl text-lg leading-relaxed text-white/85" style={line(2)}>
              {o.intro}
            </p>
            <dl className="rh-line mt-7 grid max-w-xl gap-x-8 gap-y-4 sm:grid-cols-2" style={line(3)}>
              {o.facts.map((f) => (
                <div key={f.label} className="border-t border-white/20 pt-3">
                  <dt className="text-sm text-white/65">{f.label}</dt>
                  <dd className="mt-0.5 font-semibold text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <LeadForm
            source={source}
            trip={o.name}
            title="Claim this offer"
            note="Send your dates and group size. We reply with a quote, usually the same day."
            className="rh-card"
          />
        </div>
      </section>

      {/* How it works, with the one supporting photo */}
      <section aria-labelledby="how-h" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <h2 id="how-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            How the offer works
          </h2>
          <ul className="mt-8 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {o.details.map((d) => (
              <li key={d} className="flex items-start gap-3 py-4 text-[17px] leading-relaxed text-[#5C4452]">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#A53A0C]" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <img
          src={o.secondImage}
          alt={o.secondImageAlt}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]"
        />
      </section>

      <div className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <OfferInclusions />
        </div>
      </div>

      {/* Tours the offer suits */}
      <section aria-labelledby="tours-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="tours-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Tours this offer works well with
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
            Open a tour to see the day-by-day plan, then ask for your quote with the offer applied.
          </p>
        </div>
        <div className="mt-10">
          <OfferTourCards ids={o.tours} />
        </div>
        {o.extraLinks.length > 0 && (
          <p className="mt-8 text-[15px] text-[#5C4452]">
            Also useful:{' '}
            {o.extraLinks.map((l, i) => (
              <span key={l.href}>
                {i > 0 && ', '}
                <Link href={l.href} className="font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]">
                  {l.label}
                </Link>
              </span>
            ))}
            .
          </p>
        )}
      </section>

      {/* FAQ (mirrored in the FAQPage JSON-LD) and terms */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">
              Questions about this offer
            </h2>
            <div className="mt-8 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {o.faq.map((f, i) => (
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
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">Terms</h2>
            <ul className="mt-8 list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[#5C4452] marker:text-[#A53A0C]">
              {o.terms.map((t) => (
                <li key={t}>{t}</li>
              ))}
              <li>Offers apply to new bookings and are confirmed in writing on your quote.</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="other-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 id="other-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
          Other offers
        </h2>
        <div className="mt-10">
          <OtherOffers current={o.id} />
        </div>
      </section>

      {/* Closing request on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Tell us your dates. We confirm the offer on your quote.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              A day-by-day plan, the hotels, the car and the guides, sent to your WhatsApp. Nothing is booked until you
              say yes.
            </p>
          </div>
          <LeadForm source={source} trip={o.name} title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
