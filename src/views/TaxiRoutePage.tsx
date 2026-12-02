import Link from 'next/link';
import { ChevronRight, Plus } from 'lucide-react';
import type { TaxiRoute, ServiceLanding, TaxiRouteFaq } from '../data/taxiRoutesData';
import { TAXI_ROUTES } from '../data/taxiRoutesData';
import { TAXI_FLEET } from '../data/taxiData';
import { TOUR_PACKAGES } from '../data/toursData';
import { SITE_URL } from '../data/seoData';
import { LeadForm } from '../components/LeadForm';

type Landing = (TaxiRoute & { kind: 'route' }) | (ServiceLanding & { kind: 'service' });

const h2 = 'font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl';
const body = 'text-[15px] leading-relaxed text-[#4E3143] md:text-base';
const section = 'border-t border-[#E3D2D9] pt-10';
const thumb = (url: string) => url.replace(/w=\d+/, 'w=320');

function faqLd(faqs: TaxiRouteFaq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/**
 * Shared server-rendered layout for /taxi/<route> pages and service landing pages
 * (e.g. /tempo-traveller-on-rent-delhi). `trip` pre-selects the trip in the enquiry forms.
 */
export function TaxiLandingView({ page, path, trip }: { page: Landing; path: string; trip?: string }) {
  const url = `${SITE_URL}${path}`;
  const vehicles = TAXI_FLEET.filter((v) => page.recommendedVehicles.includes(v.id));
  const tours = TOUR_PACKAGES.filter((t) => page.relatedTours.includes(t.id));
  const routes = TAXI_ROUTES.filter((r) => page.relatedRoutes.includes(r.id));
  const crumbName = page.kind === 'route' ? `${page.from} to ${page.to} Taxi` : page.h1;
  const leadTrip = page.kind === 'route' ? `Taxi: Delhi to ${page.to}` : (trip ?? 'Taxi with driver only');
  const source = page.kind === 'route' ? `Taxi route page: ${page.id}` : `Taxi service page: ${page.id}`;

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TaxiService',
        '@id': `${url}#service`,
        name: page.h1,
        description: page.answerSummary,
        url,
        image: page.heroImage,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed:
          page.kind === 'route'
            ? [
                { '@type': 'City', name: page.from },
                { '@type': 'City', name: page.to },
              ]
            : [{ '@type': 'City', name: 'Delhi' }],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Taxi Service', item: `${SITE_URL}/taxi` },
          { '@type': 'ListItem', position: 3, name: crumbName, item: url },
        ],
      },
      faqLd(page.faqs),
    ],
  };

  const heroPoints = [
    'Private AC vehicle with driver',
    'Pickup from your hotel, home or Delhi Airport',
    'Quote on WhatsApp, usually the same day',
  ];

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="border-b border-[#EADBDF] bg-white">
        <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 px-4 text-sm text-[#735467] sm:px-6 lg:px-8">
          <li>
            <Link href="/" className="inline-block py-2.5 hover:text-[#4A0E35] hover:underline">Home</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5 text-[#C4B0BC]" aria-hidden="true" />
          <li>
            <Link href="/taxi" className="inline-block py-2.5 hover:text-[#4A0E35] hover:underline">Taxi Service</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5 text-[#C4B0BC]" aria-hidden="true" />
          <li aria-current="page" className="min-w-0 truncate py-2.5 font-semibold text-[#4A0E35]">{crumbName}</li>
        </ol>
      </nav>

      {/* Hero: answer-first summary, quick facts, and the enquiry form */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src={page.heroImage.replace(/w=\d+/, 'w=2000')}
          alt={page.h1}
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.95)_0%,rgba(74,14,53,0.86)_45%,rgba(74,14,53,0.4)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-16 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="min-w-0 text-white">
            <h1 className="rh-line font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl" style={{ '--i': 0 } as React.CSSProperties}>
              {page.h1}
            </h1>
            <p className="rh-line mt-6 max-w-[68ch] text-lg leading-relaxed text-white/90" style={{ '--i': 1 } as React.CSSProperties}>
              {page.answerSummary}
            </p>

            {page.kind === 'route' && (
              <dl
                className="rh-line mt-8 grid max-w-2xl gap-y-4 border-y border-white/20 py-5 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:gap-x-8"
                style={{ '--i': 2 } as React.CSSProperties}
              >
                <div className="min-w-0">
                  <dt className="text-sm text-white/70">Distance</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-[#FFA000]">{page.distanceKm}</dd>
                </div>
                <div className="min-w-0 sm:border-l sm:border-white/20 sm:pl-8">
                  <dt className="text-sm text-white/70">Drive time</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-[#FFA000]">{page.driveTime}</dd>
                </div>
                <div className="min-w-0 sm:border-l sm:border-white/20 sm:pl-8">
                  <dt className="text-sm text-white/70">Route</dt>
                  <dd className="mt-1 text-[15px] font-semibold leading-snug">{page.routeVia}</dd>
                </div>
              </dl>
            )}

            <ul className="rh-line mt-7 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-white/90" style={{ '--i': 3 } as React.CSSProperties}>
              {heroPoints.map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFA000]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <LeadForm
            source={`${source} (hero)`}
            trip={leadTrip}
            title="Get a quote for this trip"
            note="Tell us your date, pickup point and number of travellers. We reply with vehicle options and a quote on WhatsApp."
            className="rh-card"
          />
        </div>
      </section>

      {/* Body: content on the left, related links on the right */}
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16 lg:px-8">
        <div className="min-w-0 space-y-14">
          {/* Intro */}
          <section>
            <h2 className={h2}>
              {page.kind === 'route' ? `About the ${page.from} to ${page.to} Drive` : 'Overview'}
            </h2>
            <div className={`mt-5 max-w-[68ch] space-y-4 ${body}`}>
              {page.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Route-only sections */}
          {page.kind === 'route' && (
            <>
              <section className={section}>
                <h2 className={h2}>Stops Worth Making on the Way</h2>
                <ol className="mt-6 space-y-6">
                  {page.stopsEnRoute.map((s, i) => (
                    <li key={s.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
                      <span className="font-serif text-3xl font-semibold leading-none text-[#F05A28]">{i + 1}</span>
                      <div className="min-w-0">
                        <h3 className="font-serif text-xl font-semibold text-[#4A0E35]">{s.name}</h3>
                        <p className={`mt-1.5 max-w-[68ch] ${body}`}>{s.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className={section}>
                <h2 className={h2}>Places to See in {page.to}</h2>
                <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                  {page.sightseeingAtDestination.map((s) => (
                    <div key={s.name} className="min-w-0 border-l-2 border-[#FFA000] pl-4">
                      <dt className="font-serif text-xl font-semibold text-[#4A0E35]">{s.name}</dt>
                      <dd className={`mt-1.5 ${body}`}>{s.description}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </>
          )}

          {/* Service-only sections */}
          {page.kind === 'service' &&
            page.sections.map((sec) => (
              <section key={sec.heading} className={section}>
                <h2 className={h2}>{sec.heading}</h2>
                <p className={`mt-5 max-w-[68ch] ${body}`}>{sec.body}</p>
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-5 max-w-[68ch] space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className={`flex items-start gap-3 ${body}`}>
                        <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

          {/* Trip types */}
          <section className={section}>
            <h2 className={h2}>Trip Options You Can Book</h2>
            <dl className="mt-6 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {page.tripTypes.map((t) => (
                <div key={t.name} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                  <dt className="font-semibold text-[#24131E]">{t.name}</dt>
                  <dd className={body}>{t.description}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Vehicles */}
          {vehicles.length > 0 && (
            <section className={section}>
              <h2 className={h2}>Recommended Vehicles</h2>
              <ul className="mt-6 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
                {vehicles.map((v) => (
                  <li key={v.id} className="flex items-start gap-4 py-4">
                    <img src={thumb(v.image)} alt={v.name} loading="lazy" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-semibold leading-snug text-[#4A0E35]">{v.name}</h3>
                      <p className="mt-1 text-[15px] text-[#24131E]">
                        {v.capacity} · {v.luggage}
                      </p>
                      <p className="mt-1 text-[15px] text-[#5C4452]">Best for: {v.idealFor}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[15px] text-[#5C4452]">
                Compare every car on the{' '}
                <Link href="/taxi" className="font-semibold text-[#A53A0C] hover:underline">taxi service from Delhi</Link> page.
              </p>
            </section>
          )}

          {/* Tips + best time */}
          <section className={section}>
            <h2 className={h2}>Travel Tips</h2>
            <ul className="mt-6 max-w-[68ch] space-y-3">
              {page.travelTips.map((tip) => (
                <li key={tip} className={`flex items-start gap-3 ${body}`}>
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            {page.kind === 'route' && (
              <div className="mt-8 max-w-[68ch] border-l-2 border-[#4A0E35] pl-4">
                <h3 className="font-serif text-xl font-semibold text-[#4A0E35]">Best time to travel</h3>
                <p className={`mt-1.5 ${body}`}>{page.bestTimeToTravel}</p>
              </div>
            )}
          </section>

          {/* Hinglish section for domestic searchers */}
          <section className={section} lang="hi-Latn">
            <h2 className={h2}>{page.hinglish.heading}</h2>
            <p className={`mt-5 max-w-[68ch] ${body}`}>{page.hinglish.body}</p>
          </section>
        </div>

        {/* Sidebar: related pages */}
        <aside className="min-w-0 space-y-10 lg:pt-1">
          {routes.length > 0 && (
            <div>
              <h2 className="border-b border-[#E3D2D9] pb-3 font-serif text-2xl font-semibold text-[#4A0E35]">
                Other Taxi Routes from Delhi
              </h2>
              <ul className="divide-y divide-[#F0E4E9]">
                {routes.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/taxi/${r.id}`}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 py-3 text-[15px] font-semibold text-[#4A0E35] hover:text-[#A53A0C] hover:underline"
                    >
                      <span>{r.from} to {r.to} Taxi</span>
                      <span className="text-sm font-normal text-[#735467]">{r.distanceKm.replace('≈ ', '')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tours.length > 0 && (
            <div>
              <h2 className="border-b border-[#E3D2D9] pb-3 font-serif text-2xl font-semibold text-[#4A0E35]">
                Related Tour Packages
              </h2>
              <ul className="divide-y divide-[#F0E4E9]">
                {tours.map((t) => (
                  <li key={t.id}>
                    <Link href={`/tour/${t.id}`} className="flex items-center gap-3 py-3 hover:text-[#A53A0C]">
                      <img src={thumb(t.heroImage)} alt="" loading="lazy" className="h-12 w-16 shrink-0 rounded-md object-cover" />
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold leading-snug text-[#24131E] hover:underline">{t.title}</span>
                        <span className="block text-sm text-[#735467]">{t.duration}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {page.relatedBlogs.length > 0 && (
            <div>
              <h2 className="border-b border-[#E3D2D9] pb-3 font-serif text-2xl font-semibold text-[#4A0E35]">Travel Guides</h2>
              <ul className="divide-y divide-[#F0E4E9]">
                {page.relatedBlogs.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/blog/${slug}`}
                      className="block py-3 text-[15px] font-semibold capitalize text-[#4A0E35] hover:text-[#A53A0C] hover:underline"
                    >
                      {slug.replace(/-/g, ' ')}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* FAQ: mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Frequently Asked Questions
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
            {page.faqs.map((f, i) => (
              <details key={f.question} className="rh-faq group" open={i === 0}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                  <h3 className="font-serif text-xl font-semibold text-[#4A0E35]">{f.question}</h3>
                  <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.answer}</p>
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
              {page.kind === 'route' ? `Book your ${page.from} to ${page.to} taxi` : 'Get your Tempo Traveller quote'}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Send your travel date, pickup point and number of travellers. We reply with vehicle options and a clear
              quote, with tolls, state tax and driver allowance explained upfront. There is no fee to enquire.
            </p>
          </div>
          <LeadForm source={`${source} (closing)`} trip={leadTrip} title="Send your taxi request" />
        </div>
      </section>
    </div>
  );
}
