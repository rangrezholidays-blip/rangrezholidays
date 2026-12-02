import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Clock,
  Route as RouteIcon,
  ChevronRight,
  CheckCircle2,
  Car,
  Users,
  Sun,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import type { TaxiRoute, ServiceLanding, TaxiRouteFaq } from '../data/taxiRoutesData';
import { TAXI_ROUTES } from '../data/taxiRoutesData';
import { TAXI_FLEET } from '../data/taxiData';
import { TOUR_PACKAGES } from '../data/toursData';
import { SITE_URL } from '../data/seoData';
import { EnquiryCtas } from '../components/EnquiryCtas';

type Landing = (TaxiRoute & { kind: 'route' }) | (ServiceLanding & { kind: 'service' });

const card = 'bg-white rounded-3xl p-6 sm:p-8 border border-[#EADBDF] shadow-md';
const h2 = 'font-serif text-2xl font-bold text-[#4A0E35] mb-4';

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

/** Shared server-rendered layout for /taxi/<route> pages and service landing pages. */
export function TaxiLandingView({ page, path }: { page: Landing; path: string }) {
  const url = `${SITE_URL}${path}`;
  const vehicles = TAXI_FLEET.filter((v) => page.recommendedVehicles.includes(v.id));
  const tours = TOUR_PACKAGES.filter((t) => page.relatedTours.includes(t.id));
  const routes = TAXI_ROUTES.filter((r) => page.relatedRoutes.includes(r.id));
  const crumbName = page.kind === 'route' ? `${page.from} to ${page.to} Taxi` : page.h1;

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

  return (
    <div className="bg-[#FAF7F5] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="bg-white border-b border-[#EADBDF] py-3 px-4 sm:px-6 lg:px-8">
        <ol className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-medium text-[#735467]">
          <li>
            <Link href="/" className="inline-block py-2 hover:text-[#4A0E35]">Home</Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 text-[#C4B0BC]" aria-hidden />
          <li>
            <Link href="/taxi" className="inline-block py-2 hover:text-[#4A0E35]">Taxi Service</Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 text-[#C4B0BC]" aria-hidden />
          <li className="text-[#F05A28] font-bold truncate">{crumbName}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative bg-[#26071B] text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src={page.heroImage} alt={page.h1} className="w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#200516]/95 via-[#200516]/80 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold leading-tight">{page.h1}</h1>
            <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed">{page.answerSummary}</p>

            {page.kind === 'route' && (
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-black/30 border border-white/10 rounded-2xl p-3 flex items-center gap-2">
                  <RouteIcon className="w-4 h-4 text-[#FFA000]" aria-hidden />
                  <dt className="text-white/70">Distance</dt>
                  <dd className="font-bold ml-auto">{page.distanceKm}</dd>
                </div>
                <div className="bg-black/30 border border-white/10 rounded-2xl p-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FFA000]" aria-hidden />
                  <dt className="text-white/70">Drive time</dt>
                  <dd className="font-bold ml-auto">{page.driveTime}</dd>
                </div>
                <div className="bg-black/30 border border-white/10 rounded-2xl p-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FFA000]" aria-hidden />
                  <dt className="text-white/70">Via</dt>
                  <dd className="font-bold ml-auto text-right">{page.routeVia}</dd>
                </div>
              </dl>
            )}

            <EnquiryCtas topic={page.h1} className="mt-7" />
            <p className="mt-3 text-xs text-white/70">
              Private AC vehicle with driver · Pickup from your hotel, home or Delhi Airport · Quote on WhatsApp within minutes
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* Intro */}
          <section className={card}>
            <h2 className={h2}>
              {page.kind === 'route' ? `About the ${page.from} to ${page.to} Drive` : 'Overview'}
            </h2>
            <div className="space-y-3 text-sm text-[#4E3143] leading-relaxed">
              {page.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Trip types */}
          <section className={card}>
            <h2 className={h2}>Trip Options You Can Book</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {page.tripTypes.map((t) => (
                <div key={t.name} className="p-4 rounded-2xl bg-[#FAF4F8] border border-[#F0E6EC]">
                  <h3 className="font-bold text-sm text-[#4A0E35] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F05A28]" aria-hidden />
                    {t.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4E3143] leading-relaxed">{t.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Route-only sections */}
          {page.kind === 'route' && (
            <>
              <section className={card}>
                <h2 className={h2}>Stops Worth Making on the Way</h2>
                <ol className="space-y-4">
                  {page.stopsEnRoute.map((s, i) => (
                    <li key={s.name} className="flex gap-3">
                      <span className="w-7 h-7 shrink-0 rounded-lg bg-[#F05A28] text-white text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-sm text-[#4A0E35]">{s.name}</h3>
                        <p className="text-xs sm:text-sm text-[#4E3143] leading-relaxed mt-1">{s.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className={card}>
                <h2 className={h2}>Places to See in {page.to}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {page.sightseeingAtDestination.map((s) => (
                    <div key={s.name} className="p-4 rounded-2xl border border-[#F0E6EC]">
                      <h3 className="font-bold text-sm text-[#4A0E35]">{s.name}</h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#4E3143] leading-relaxed">{s.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Service-only sections */}
          {page.kind === 'service' &&
            page.sections.map((sec) => (
              <section key={sec.heading} className={card}>
                <h2 className={h2}>{sec.heading}</h2>
                <p className="text-sm text-[#4E3143] leading-relaxed">{sec.body}</p>
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="text-sm text-[#4E3143] flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#F05A28] shrink-0 mt-0.5" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

          {/* Mid-page CTA */}
          <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#24061A] to-[#3B0827] text-white">
            <h2 className="font-serif text-2xl font-bold">Get Your Quote in Minutes</h2>
            <p className="mt-2 text-sm text-white/80">
              Send your travel date, pickup point and number of travellers. We reply with vehicle options and a clear quote — tolls, state tax and driver allowance explained upfront.
            </p>
            <EnquiryCtas topic={page.h1} className="mt-5" />
          </section>

          {/* Vehicles */}
          {vehicles.length > 0 && (
            <section className={card}>
              <h2 className={h2}>Recommended Vehicles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicles.map((v) => (
                  <div key={v.id} className="rounded-2xl border border-[#F0E6EC] overflow-hidden">
                    <img src={v.image} alt={v.name} loading="lazy" className="w-full h-40 object-cover" />
                    <div className="p-4">
                      <h3 className="font-bold text-sm text-[#4A0E35] flex items-center gap-2">
                        <Car className="w-4 h-4 text-[#F05A28]" aria-hidden />
                        {v.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#735467] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" aria-hidden />
                        {v.capacity} · {v.luggage}
                      </p>
                      <p className="mt-2 text-xs text-[#4E3143]">Best for: {v.idealFor}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tips + best time */}
          <section className={card}>
            <h2 className={h2}>Travel Tips</h2>
            <ul className="space-y-2.5">
              {page.travelTips.map((tip) => (
                <li key={tip} className="text-sm text-[#4E3143] flex gap-2">
                  <Lightbulb className="w-4 h-4 text-[#FFA000] shrink-0 mt-0.5" aria-hidden />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            {page.kind === 'route' && (
              <div className="mt-6 p-4 rounded-2xl bg-[#FFF5EE] border border-[#F05A28]/20">
                <h3 className="font-bold text-sm text-[#4A0E35] flex items-center gap-2">
                  <Sun className="w-4 h-4 text-[#F05A28]" aria-hidden />
                  Best time to travel
                </h3>
                <p className="mt-1.5 text-sm text-[#4E3143]">{page.bestTimeToTravel}</p>
              </div>
            )}
          </section>

          {/* Hinglish section for domestic searchers */}
          <section className={card} lang="hi-Latn">
            <h2 className={h2}>{page.hinglish.heading}</h2>
            <p className="text-sm text-[#4E3143] leading-relaxed">{page.hinglish.body}</p>
          </section>

          {/* FAQs */}
          <section className={card}>
            <h2 className={h2}>Frequently Asked Questions</h2>
            <div className="space-y-3">
              {page.faqs.map((f, i) => (
                <details key={f.question} className="group rounded-2xl border border-[#F0E6EC] bg-[#FAF4F8] p-4" open={i === 0}>
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-[#4A0E35]">{f.question}</h3>
                    <ChevronRight className="w-4 h-4 shrink-0 mt-0.5 text-[#F05A28] transition-transform group-open:rotate-90" aria-hidden />
                  </summary>
                  <p className="mt-3 text-sm text-[#4E3143] leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#EADBDF] shadow-lg lg:sticky lg:top-24 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#4A0E35]">Book This Ride</h2>
            <p className="text-xs text-[#735467]">
              Tell us your date and pickup point. You get vehicle options and a quote — no booking fee to enquire.
            </p>
            <EnquiryCtas topic={page.h1} variant="light" className="flex-col items-stretch [&>*]:justify-center" />
          </div>

          {routes.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-[#EADBDF] shadow-md">
              <h2 className="font-serif text-lg font-bold text-[#4A0E35] mb-3">Other Taxi Routes from Delhi</h2>
              <ul className="space-y-1">
                {routes.map((r) => (
                  <li key={r.id}>
                    <Link href={`/taxi/${r.id}`} className="flex items-center justify-between py-2.5 text-sm text-[#4E3143] hover:text-[#F05A28]">
                      <span>{r.from} to {r.to} Taxi</span>
                      <ArrowRight className="w-4 h-4" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tours.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-[#EADBDF] shadow-md">
              <h2 className="font-serif text-lg font-bold text-[#4A0E35] mb-3">Related Tour Packages</h2>
              <ul className="space-y-1">
                {tours.map((t) => (
                  <li key={t.id}>
                    <Link href={`/tour/${t.id}`} className="flex items-center justify-between py-2.5 text-sm text-[#4E3143] hover:text-[#F05A28]">
                      <span>{t.title} <span className="text-[#735467]">({t.duration})</span></span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {page.relatedBlogs.length > 0 && (
            <div className="bg-white rounded-3xl p-6 border border-[#EADBDF] shadow-md">
              <h2 className="font-serif text-lg font-bold text-[#4A0E35] mb-3">Travel Guides</h2>
              <ul className="space-y-1">
                {page.relatedBlogs.map((slug) => (
                  <li key={slug}>
                    <a href={`/blog/${slug}`} className="flex items-center justify-between py-2.5 text-sm text-[#4E3143] hover:text-[#F05A28] capitalize">
                      <span>{slug.replace(/-/g, ' ')}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
