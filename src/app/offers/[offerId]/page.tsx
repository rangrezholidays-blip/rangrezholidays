import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BadgeCheck,
  Car,
  CheckCircle2,
  Clock3,
  Hotel,
  MapPinned,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Ticket,
  UserRound,
  Wallet,
} from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { OtherOffers } from '@/components/OfferParts';
import { OfferCountdown } from '@/components/offer/OfferCountdown';
import { OfferTourRow } from '@/components/offer/OfferTourRow';
import { OFFERS, OFFER_PACKAGE_INCLUSIONS as OFFER_PACKAGE_INCLUDES, getOffer } from '@/data/offersData';
import { TOUR_PACKAGES } from '@/data/toursData';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '@/lib/site';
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
  const base = buildMetadata({ title: o.seoTitle, description: o.metaDescription, path: `/offers/${o.id}`, image: o.image });
  return { ...base, keywords: OFFER_KEYWORDS[o.id] ?? [o.keyword] };
}

const line = (i: number) => ({ '--i': i }) as React.CSSProperties;

/** Search phrases per offer (one primary keyword each, plus close variants and Hinglish where Indians search that way). */
const OFFER_KEYWORDS: Record<string, string[]> = {
  'new-year-tour-offer': ['new year tour packages', 'new year tour packages 2027', 'new year offer tour packages from delhi', 'new year trip from delhi', 'new year me ghumne ki jagah', '25% off tour packages india', 'new year taxi offer delhi'],
  'group-tour-packages-from-delhi': ['group tour packages from delhi', 'family tour packages from delhi', 'group tour from delhi', 'tempo traveller tour package', 'office group trip from delhi', 'family trip from delhi'],
  'free-delhi-airport-pickup': ['free delhi airport pickup', 'delhi airport pickup tour package', 'delhi airport taxi with tour', 'igi airport pickup india tour', 'airport transfer delhi tour'],
  'early-bird-tour-offer': ['early bird tour offer', 'char dham yatra 2027 early booking', 'early booking tour packages india', 'book india tour early discount'],
  'honeymoon-package-offer': ['honeymoon package offer', 'honeymoon packages from delhi', 'manali honeymoon package offer', 'udaipur honeymoon package', 'candlelight dinner honeymoon india'],
};

const TRUST = [
  { icon: ShieldCheck, title: 'Private tour', text: 'Your own car and driver' },
  { icon: Clock3, title: 'Quick reply', text: 'Plan and quote, usually same day' },
  { icon: BadgeCheck, title: 'Offer in writing', text: 'Shown on your quote before you pay' },
  { icon: Wallet, title: 'Free to ask', text: 'No payment needed for a plan' },
];

const STEPS = [
  { title: 'Send your dates', text: 'Use the form, WhatsApp or a call. Mention the offer.' },
  { title: 'Get your plan with the offer', text: 'Day-by-day plan, hotels and car, with the offer applied on the quote.' },
  { title: 'Confirm and travel', text: 'Nothing is booked until you say yes. We stay on WhatsApp for the whole trip.' },
];

const INCLUDE_ICONS = { transfers: Car, hotel: Hotel, taxi: MapPinned, guide: UserRound, entries: Ticket } as const;

export default async function Page({ params }: { params: Promise<{ offerId: string }> }) {
  const { offerId } = await params;
  const o = getOffer(offerId)!;
  const url = `${SITE_URL}/offers/${o.id}`;
  const source = `Offer page: ${o.id}`;
  const live = o.expires ? Date.now() < Date.parse(`${o.expires}T23:59:59+05:30`) : false;
  const wa = whatsappLink(`Hi Rangrez Holidays, I want the ${o.name} (${o.headline}). My dates are: `);
  const tours = o.tours.map((id) => TOUR_PACKAGES.find((t) => t.id === id)).filter((t) => t !== undefined);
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
        '@id': `${url}#webpage`,
        name: o.h1,
        url,
        description: o.metaDescription,
        inLanguage: 'en',
        keywords: (OFFER_KEYWORDS[o.id] ?? [o.keyword]).join(', '),
        primaryImageOfPage: { '@type': 'ImageObject', url: o.image },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        ...(o.expires ? { expires: o.expires } : {}),
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#offer-summary'] },
      },
      {
        '@type': 'ItemList',
        name: `Tours for the ${o.name}`,
        itemListElement: tours.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'TouristTrip', name: t.title, url: `${SITE_URL}/tour/${t.id}`, image: t.heroImage, touristType: t.travelStyles },
        })),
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

      {/* ── Hero: the offer, urgency and the form on the first screen ── */}
      <section data-anim="hero-parallax" className="relative isolate overflow-hidden bg-[#24061A]">
        <div data-hero-media className="absolute -top-[7%] left-0 -z-10 h-[115%] w-full">
          <img src={o.image} alt={o.imageAlt} fetchPriority="high" className="rh-photo h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(36,6,26,0.97)_0%,rgba(74,14,53,0.88)_48%,rgba(74,14,53,0.35)_100%)]" />
        <div aria-hidden="true" className="rh-glow absolute -left-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#F05A28]/25 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-8 px-4 pb-14 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:px-8 lg:pb-20">
          <div className="min-w-0 text-white">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70">
              <ol className="flex flex-wrap gap-x-2">
                <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/offers" className="hover:text-white hover:underline">Offers</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">{o.name}</li>
              </ol>
            </nav>

            <p className="rh-line mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFA000] px-4 py-1.5 text-[14px] font-bold text-[#24061A]" style={line(0)}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {live ? 'Limited-time offer' : o.name}
            </p>
            <p className="rh-line rh-shine mt-5 font-serif text-[4.2rem] font-bold leading-[0.9] sm:text-8xl lg:text-[7.5rem]" style={line(1)}>
              {o.headline}
            </p>
            <h1 className="rh-line mt-5 max-w-2xl font-serif text-3xl font-semibold leading-[1.1] md:text-4xl lg:text-[2.75rem]" style={line(2)}>
              {o.h1}
            </h1>
            <p id="offer-summary" className="rh-line mt-5 max-w-xl text-lg leading-relaxed text-white/85" style={line(3)}>
              {o.intro}
            </p>

            {live && o.expires && (
              <div className="rh-line mt-7" style={line(4)}>
                <p className="mb-2.5 text-[15px] font-semibold text-[#FFB547]">Offer ends in</p>
                <OfferCountdown expires={o.expires} />
              </div>
            )}
          </div>

          <div className="lg:row-span-2 lg:self-center">
            <div className="rh-card relative">
              <span className="absolute -top-3 left-6 z-10 rounded-full bg-[#F05A28] px-4 py-1.5 text-[14px] font-bold text-white shadow-lg">
                Claim {o.headline.toLowerCase().startsWith('free') ? 'your ' + o.headline.toLowerCase() : o.headline}
              </span>
              <LeadForm
                source={source}
                trip={o.name}
                title="Get your offer quote"
                note="Send your dates and group size. We reply on WhatsApp with the plan and the offer applied, usually the same day."
              />
            </div>
          </div>

          <div className="min-w-0 text-white">
            <ul className="grid max-w-2xl gap-x-8 gap-y-3 sm:grid-cols-2">
              {o.facts.map((f) => (
                <li key={f.label} className="flex items-start gap-3 rounded-xl bg-white/[0.07] p-3.5 ring-1 ring-white/10 backdrop-blur-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB547]" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[13px] text-white/65">{f.label}</span>
                    <span className="block font-semibold leading-snug">{f.value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a data-magnetic href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-[#06361F] transition-colors hover:bg-[#3BE07A]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Claim on WhatsApp
              </a>
              <a data-magnetic href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-[#4A0E35]">
                <Phone className="h-5 w-5" aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust strip ── */}
      <div className="border-b border-[#EADBDF] bg-white">
        <ul data-anim="stagger" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#FFF1E6] text-[#F05A28]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-[#24131E]">{title}</span>
                <span className="block text-[14px] leading-snug text-[#735467]">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── What you get ── */}
      <section aria-labelledby="get-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="get-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            What you get with this offer
          </h2>
          <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-[#5C4452]">
            Every offer package includes these five things, listed on your quote with the hotels and car chosen for your dates.
          </p>
        </div>
        <ul data-anim="stagger" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {OFFER_PACKAGE_INCLUDES.map((i) => {
            const Icon = INCLUDE_ICONS[i.id];
            return (
              <li key={i.id} className="group rounded-2xl border border-[#EADBDF] bg-white p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(74,14,53,0.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#4A0E35] text-[#FFB547] transition-colors group-hover:bg-[#F05A28] group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[#24131E]">{i.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5C4452]">{i.text}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">How the offer works</h2>
            <ul data-anim="stagger" className="mt-6 space-y-3">
              {o.details.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-xl bg-white p-4 text-[17px] leading-relaxed text-[#4E3143] ring-1 ring-[#EADBDF]">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0F7A4D]" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div data-anim="clip" className="overflow-hidden rounded-2xl">
            <img src={o.secondImage} alt={o.secondImageAlt} loading="lazy" className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
          </div>
        </div>
      </section>

      {/* ── Tours the offer suits ── */}
      <section aria-labelledby="tours-h" className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="tours-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Tours this offer works well with
            </h2>
            <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Tap Enquire on any tour and we send the plan with the offer applied.
            </p>
          </div>
          <div className="mt-10">
            <OfferTourRow ids={o.tours} />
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
        </div>
      </section>

      {/* ── Three steps ── */}
      <section aria-labelledby="steps-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 id="steps-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
          Claim it in three steps
        </h2>
        <ol data-anim="stagger" className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((st, i) => (
            <li key={st.title} className="relative overflow-hidden rounded-2xl bg-[#4A0E35] p-7 text-white">
              <span aria-hidden="true" className="absolute -right-3 -top-6 font-serif text-[8rem] font-bold leading-none text-white/[0.07]">{i + 1}</span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F05A28] font-serif text-lg font-bold">{i + 1}</span>
              <h3 className="mt-5 font-serif text-2xl font-semibold">{st.title}</h3>
              <p className="mt-2 leading-relaxed text-white/80">{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── FAQ (mirrored in the FAQPage JSON-LD) and terms ── */}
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
          <div className="rounded-2xl bg-[#FAF7F5] p-6 ring-1 ring-[#EADBDF] lg:self-start">
            <h2 className="font-serif text-2xl font-semibold leading-tight text-[#4A0E35]">Offer terms</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-[#5C4452] marker:text-[#A53A0C]">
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
          More offers you can combine
        </h2>
        <div className="mt-10">
          <OtherOffers current={o.id} />
        </div>
      </section>

      {/* ── Closing request ── */}
      <section aria-labelledby="plan-h" className="relative isolate overflow-hidden bg-[#4A0E35]">
        <div data-anim="parallax" aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden opacity-25">
          <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(74,14,53,0.97)_30%,rgba(74,14,53,0.78)_100%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_420px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <p className="font-serif text-5xl font-bold text-[#FFB547] md:text-6xl">{o.headline}</p>
            <h2 id="plan-h" className="mt-3 font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Tell us your dates. We confirm the offer on your quote.
            </h2>
            {live && o.expires && (
              <div className="mt-7">
                <OfferCountdown expires={o.expires} />
              </div>
            )}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              A day-by-day plan, the hotels, the car and the guides, sent to your WhatsApp. Nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source={`${source} (closing)`} trip={o.name} title="Claim this offer" />
        </div>
      </section>
    </div>
  );
}
