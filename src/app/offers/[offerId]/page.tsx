import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { EnquiryCtas } from '@/components/EnquiryCtas';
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

export default async function Page({ params }: { params: Promise<{ offerId: string }> }) {
  const { offerId } = await params;
  const o = getOffer(offerId)!;
  const url = `${SITE_URL}/offers/${o.id}`;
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

      <section className="bg-white border-b border-[#EADBDF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14 grid gap-10 md:grid-cols-[1.05fr_1fr] items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-[#735467]">
              <Link href="/" className="hover:underline">Home</Link> / <Link href="/offers" className="hover:underline">Offers</Link> /{' '}
              <span>{o.name}</span>
            </nav>
            <p className="mt-6 font-serif font-bold text-[#F05A28] text-5xl md:text-6xl leading-none">{o.headline}</p>
            <h1 className="mt-4 font-serif text-3xl md:text-4xl font-bold text-[#4A0E35] leading-tight">{o.h1}</h1>
            <p className="mt-4 text-lg text-[#5C4452] leading-relaxed max-w-xl">{o.intro}</p>
            <dl className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3 max-w-xl">
              {o.facts.map((f) => (
                <div key={f.label} className="border-t border-[#EADBDF] pt-3">
                  <dt className="text-xs font-semibold text-[#735467]">{f.label}</dt>
                  <dd className="mt-0.5 font-semibold text-[#4A0E35]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <EnquiryCtas topic={`Offer: ${o.name}`} variant="light" className="mt-7" />
          </div>
          <div className="relative">
            <img src={o.image.replace('w=1600', 'w=1200')} alt={o.imageAlt} fetchPriority="high" className="w-full aspect-[4/5] object-cover rounded-2xl" />
            <img
              src={o.secondImage}
              alt={o.secondImageAlt}
              loading="lazy"
              className="hidden md:block absolute -bottom-8 -left-8 w-44 aspect-square object-cover rounded-xl border-4 border-white shadow-lg"
            />
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <section className="max-w-3xl">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">How the offer works</h2>
          <ul className="mt-5 space-y-3">
            {o.details.map((d) => (
              <li key={d} className="flex gap-3 text-[#5C4452] leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" /> {d}
              </li>
            ))}
          </ul>
        </section>

        <OfferInclusions />

        <section>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Tours this offer works well with</h2>
          <p className="mt-2 text-[#5C4452]">Open a tour to see the day-by-day plan, then ask for your quote with the offer applied.</p>
          <div className="mt-6">
            <OfferTourCards ids={o.tours} />
          </div>
          {o.extraLinks.length > 0 && (
            <p className="mt-6 text-sm text-[#5C4452]">
              Also useful:{' '}
              {o.extraLinks.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && ', '}
                  <Link href={l.href} className="font-semibold text-[#A53A0C] underline underline-offset-2 hover:text-[#4A0E35]">
                    {l.label}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </section>

        <section className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#4A0E35]">Questions about this offer</h2>
            <div className="mt-4 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {o.faq.map((f) => (
                <details key={f.q} className="py-4">
                  <summary className="cursor-pointer font-semibold text-[#4A0E35]">{f.q}</summary>
                  <p className="mt-2 text-[#5C4452] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#4A0E35]">Terms</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#5C4452] list-disc pl-5">
              {o.terms.map((t) => (
                <li key={t}>{t}</li>
              ))}
              <li>Offers apply to new bookings and are confirmed in writing on your quote.</li>
            </ul>
            <div className="mt-6 rounded-2xl bg-white border border-[#EADBDF] p-6">
              <p className="font-serif text-xl font-bold text-[#4A0E35]">Claim this offer</p>
              <p className="mt-1 text-sm text-[#5C4452]">Send your dates and group size. We reply with a quote, usually the same day.</p>
              <EnquiryCtas topic={`Offer: ${o.name}`} variant="light" className="mt-4" />
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Other offers</h2>
          <div className="mt-6">
            <OtherOffers current={o.id} />
          </div>
        </section>
      </div>
    </div>
  );
}
