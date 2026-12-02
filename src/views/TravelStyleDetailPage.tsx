'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ChevronRight, Plus } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { TRAVEL_STYLES_DATA } from '../data/travelStylesData';
import { TOUR_PACKAGES } from '../data/toursData';
import { TAXI_FLEET } from '../data/taxiData';
import { SITE_URL } from '../data/seoData';
import { whatsappLink } from '../lib/site';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1600&auto=format&fit=crop';

// 'friends' was retired (it 308-redirects to the group-tour offer), so it is never linked.
const LIVE_STYLES = TRAVEL_STYLES_DATA.filter((s) => s.id !== 'friends');
const GROUP_TOURS_HREF = '/offers/group-tour-packages-from-delhi';

// Keyword h1 per style ("family tour packages from delhi", "honeymoon packages from delhi", ...).
const H1_OVERRIDES: Record<string, string> = {
  family: 'Family tour packages from Delhi',
  honeymoon: 'Honeymoon packages from Delhi',
  solo: 'Solo travel packages from Delhi',
  corporate: 'Corporate tour packages from Delhi',
};

// What the enquiry form pre-selects for each style.
const TRIP_LABEL: Record<string, string> = {
  family: 'Family tour',
  honeymoon: 'Honeymoon trip',
  solo: 'Solo trip',
  corporate: 'Corporate trip or offsite',
};

const thumb = (url: string) => url.replace(/w=\d+/, 'w=240');
const shortDuration = (d: string) => d.replace(/\s*\(.*\)/, '');

export const TravelStyleDetailPage: React.FC = () => {
  const { styleId } = useParams<{ styleId: string }>();

  const currentStyle = LIVE_STYLES.find(
    (s) => s.id.toLowerCase() === styleId?.toLowerCase()
  );

  if (!currentStyle) {
    return (
      <div className="flex min-h-[70vh] flex-col justify-center bg-[#FAF7F5] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <h1 className="font-serif text-4xl font-semibold text-[#4A0E35]">Travel style not found</h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#5C4452]">Choose one of these instead:</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
            {LIVE_STYLES.map((s) => (
              <li key={s.id}>
                <Link href={`/travel-style/${s.id}`} className="whitespace-nowrap text-[#A53A0C] hover:underline">
                  {H1_OVERRIDES[s.id] ?? s.navLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link href={GROUP_TOURS_HREF} className="whitespace-nowrap text-[#A53A0C] hover:underline">
                Group tour packages from Delhi
              </Link>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const matchingTours = TOUR_PACKAGES.filter((t) => currentStyle.matchingTourIds.includes(t.id));
  const matchingVehicles = TAXI_FLEET.filter((v) => currentStyle.recommendedVehicleIds.includes(v.id));
  const otherStyles = LIVE_STYLES.filter((s) => s.id !== currentStyle.id);

  const heading = H1_OVERRIDES[currentStyle.id] ?? currentStyle.title;
  const trip = TRIP_LABEL[currentStyle.id] ?? currentStyle.navLabel;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Tour packages', item: `${SITE_URL}/tours` },
      { '@type': 'ListItem', position: 3, name: currentStyle.navLabel, item: `${SITE_URL}/travel-style/${currentStyle.id}` },
    ],
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: currentStyle.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Hero: keyword h1 and the enquiry form share the first screen */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src={currentStyle.heroImage}
          alt={currentStyle.title}
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
          }}
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.94)_0%,rgba(74,14,53,0.84)_45%,rgba(74,14,53,0.3)_100%)]" />

        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/75">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/tours" className="hover:text-white hover:underline">Tour packages</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-white">{currentStyle.navLabel}</li>
            </ol>
          </nav>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="min-w-0 text-white">
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>{heading}</span>
            </h1>
            <p className="rh-line mt-4 font-serif text-xl italic text-[#FFA000]" style={{ '--i': 1 } as React.CSSProperties}>
              {currentStyle.title}
            </p>
            <p className="rh-line mt-5 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--i': 2 } as React.CSSProperties}>
              {currentStyle.tagline}. Every tour is private and starts in Delhi, with your own car and driver.
            </p>
            <dl className="rh-line mt-7 grid max-w-xl gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2" style={{ '--i': 3 } as React.CSSProperties}>
              <div>
                <dt className="text-white/65">Pacing</dt>
                <dd className="font-semibold">{currentStyle.travelPacing.split('(')[0].trim()}</dd>
              </div>
              <div>
                <dt className="text-white/65">Ideal trip length</dt>
                <dd className="font-semibold">{currentStyle.stats.avgTripDays}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-white/65">Best season</dt>
                <dd className="font-semibold text-[#FFA000]">{currentStyle.bestMonths}</dd>
              </div>
            </dl>
          </div>

          <LeadForm
            source={`Travel style page hero form: ${currentStyle.id}`}
            trip={trip}
            title={`Plan your ${trip.toLowerCase()}`}
            className="rh-card"
          />
        </div>
      </section>

      {/* Why this style suits these tours */}
      <section aria-labelledby="why-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <div className="min-w-0">
            <h2 id="why-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Crafted exclusively for {currentStyle.navLabel}
            </h2>
            <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-[#5C4452]">{currentStyle.overview}</p>
            <p className="mt-6 text-[15px] text-[#5C4452]">
              <span className="font-semibold text-[#24131E]">Top destinations for {currentStyle.navLabel}:</span>{' '}
              {currentStyle.idealDestinations.join(', ')}.
            </p>
          </div>
          <div className="min-w-0">
            <h3 className="font-serif text-2xl font-semibold text-[#4A0E35]">Why travellers choose us for this style</h3>
            <ul className="mt-5 space-y-3">
              {currentStyle.whyChooseUs.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#5C4452]">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                  <span className="max-w-[68ch]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-16 font-serif text-2xl font-semibold leading-tight text-[#4A0E35] md:text-3xl">
          Tailored inclusions for {currentStyle.navLabel}
        </h2>
        <dl className="mt-6 grid gap-x-12 border-t border-[#EADBDF] md:grid-cols-2">
          {currentStyle.tailoredPerks.map((perk) => (
            <div key={perk.title} className="border-b border-[#EADBDF] py-5">
              <dt className="font-serif text-xl font-semibold text-[#4A0E35]">{perk.title}</dt>
              <dd className="mt-1.5 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">{perk.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Matching tours, as rows with thumbnails */}
      {matchingTours.length > 0 && (
        <section aria-labelledby="tours-h" className="border-y border-[#EADBDF] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 id="tours-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
                  Handpicked packages for {currentStyle.navLabel}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
                  Open a tour for the day-by-day plan. Each one can be slowed down, shortened or combined with another.
                </p>
              </div>
              <Link href="/tours" className="whitespace-nowrap text-[15px] font-semibold text-[#A53A0C] hover:underline">
                All tour packages
              </Link>
            </div>

            <ul className="mt-10 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {matchingTours.map((pkg) => (
                <li key={pkg.id}>
                  <Link
                    href={`/tour/${pkg.id}`}
                    className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-[#FAF7F5] sm:gap-6"
                  >
                    <img
                      src={thumb(pkg.heroImage)}
                      alt=""
                      loading="lazy"
                      className="h-16 w-20 shrink-0 rounded-lg object-cover sm:h-20 sm:w-28"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = thumb(FALLBACK_IMAGE);
                      }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-lg font-semibold leading-snug text-[#4A0E35] group-hover:text-[#A53A0C] sm:text-xl">
                        {pkg.title}
                      </span>
                      <span className="mt-1 block text-sm text-[#735467] sm:hidden">{shortDuration(pkg.duration)}</span>
                      <span className="mt-1 hidden max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452] sm:line-clamp-1">
                        {pkg.tagline}
                      </span>
                      <span className="mt-1 block truncate text-sm text-[#735467]">
                        {pkg.destinations.join(', ')} · Best: {pkg.bestTimeToVisit}
                      </span>
                    </span>
                    <span className="hidden shrink-0 text-[15px] text-[#5C4452] sm:block">{shortDuration(pkg.duration)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Recommended cars */}
      {matchingVehicles.length > 0 && (
        <section aria-labelledby="fleet-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 id="fleet-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">
                Recommended chauffeur fleet
              </h2>
              <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-[#5C4452]">{currentStyle.vehicleRecommendation}</p>
              <Link href="/taxi" className="mt-5 inline-block text-[15px] font-semibold text-[#A53A0C] hover:underline">
                See all cars and taxi routes
              </Link>
            </div>
            <ul className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {matchingVehicles.map((v) => (
                <li key={v.id} className="flex items-center gap-4 py-4">
                  <img src={v.image} alt={v.name} loading="lazy" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#24131E]">{v.name}</p>
                    <p className="text-sm text-[#735467]">{v.capacity}</p>
                    <p className="mt-0.5 line-clamp-2 text-[15px] text-[#5C4452]">{v.tagline}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ: answer-first, mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Common questions from travellers booking our {currentStyle.navLabel} packages. Anything else? Ask on{' '}
              <a
                href={whatsappLink(`Namaste Rangrez Holidays, I have a question about a ${trip.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F7A4D] hover:underline"
              >
                WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {currentStyle.faqs.map((f, i) => (
              <details key={f.question} className="rh-faq group" open={i === 0}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-serif text-xl font-semibold text-[#4A0E35]">
                  {f.question}
                  <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing request: the same form, on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Plan a {currentStyle.navLabel} tour
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Send your dates and who is travelling. We send a day-by-day plan with hotels, the car and guides to your
              WhatsApp. No payment is needed to get a plan, and nothing is booked until you say yes.
            </p>
            <p className="mt-6 text-[15px] text-white/80">
              Other ways to travel:{' '}
              {otherStyles.map((s) => (
                <span key={s.id}>
                  <Link
                    href={`/travel-style/${s.id}`}
                    className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#FFA000]"
                  >
                    {H1_OVERRIDES[s.id] ?? s.navLabel}
                  </Link>
                  {', '}
                </span>
              ))}
              and for groups,{' '}
              <Link
                href={GROUP_TOURS_HREF}
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#FFA000]"
              >
                group tour packages from Delhi
              </Link>
              .
            </p>
          </div>
          <LeadForm source={`Travel style page closing form: ${currentStyle.id}`} trip={trip} title="Send your trip request" />
        </div>
      </section>
    </div>
  );
};
