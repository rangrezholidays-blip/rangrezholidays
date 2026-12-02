'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ChevronRight, Plus } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { TOUR_PACKAGES } from '../data/toursData';
import { SITE_URL } from '../data/seoData';
import { PHONE_DISPLAY, whatsappLink } from '../lib/site';

// Keyword-focused main headings for destinations that target a "tour packages" search.
// Any destination not listed here keeps its plain name as the h1.
const H1_OVERRIDES: Record<string, string> = {
  rajasthan: 'Rajasthan tour packages from Delhi',
  agra: 'Agra tour packages & Taj Mahal tours from Delhi',
  delhi: 'Delhi tour packages & sightseeing',
  uttarakhand: 'Uttarakhand tour packages & Char Dham Yatra from Delhi',
  himachal: 'Himachal tour packages from Delhi: Shimla, Manali & Spiti',
};

const thumb = (url: string) => url.replace(/w=\d+/, 'w=240');
const shortDuration = (d: string) => d.replace(/\s*\(.*\)/, '');

export const DestinationDetailPage: React.FC = () => {
  const { destinationId } = useParams<{ destinationId: string }>();

  const destination = DESTINATIONS_DATA.find(
    (d) => d.id.toLowerCase() === destinationId?.toLowerCase()
  );

  if (!destination) {
    return (
      <div className="flex min-h-[70vh] flex-col items-start justify-center bg-[#FAF7F5] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <h1 className="font-serif text-4xl font-semibold text-[#4A0E35]">Destination not found</h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#5C4452]">
            The destination you are looking for is not on this site.
          </p>
          <Link href="/destinations" className="mt-6 inline-block text-[15px] font-semibold text-[#A53A0C] hover:underline">
            See all 5 destinations
          </Link>
        </div>
      </div>
    );
  }

  // Filter tour packages connected to this destination
  const relatedTours = TOUR_PACKAGES.filter((pkg) =>
    destination.popularTours.includes(pkg.id)
  );

  const heading = H1_OVERRIDES[destination.id] ?? destination.name;
  const bestTime = destination.bestTimeToVisit.split('(')[0].trim();
  const photos = Array.from(new Set(destination.gallery || [])).filter((p) => p !== destination.heroImage).slice(0, 3);

  // Answer-first FAQ built only from this destination's data; the FAQPage JSON-LD uses the same array.
  const faqs: { q: string; a: string }[] = [
    {
      q: `When is the best time to visit ${destination.name}?`,
      a: `${destination.bestTimeToVisit}. ${destination.climateInfo}`,
    },
    ...(relatedTours.length > 0
      ? [
          {
            q: `Which ${destination.name} tour packages can I book from Delhi?`,
            a: `${relatedTours.map((t) => `${t.title} (${shortDuration(t.duration)})`).join('; ')}. Every tour is private, with your own car and driver, and can be changed to suit your dates.`,
          },
        ]
      : []),
    {
      q: `Which car is best for a ${destination.name} trip?`,
      a: `For ${destination.name} we recommend: ${destination.recommendedVehicles.join(', ')}. The right choice depends on how many people are travelling and how much luggage you carry.`,
    },
    {
      q: `Any tips before visiting ${destination.name}?`,
      a: destination.travelTips.join(' '),
    },
    {
      q: `How do I get a quote for a ${destination.name} tour?`,
      a: `Send your dates with the form on this page, on WhatsApp or by calling ${PHONE_DISPLAY}. We send a day-by-day plan and quote on WhatsApp, usually the same day.`,
    },
  ];

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${SITE_URL}/destinations` },
      { '@type': 'ListItem', position: 3, name: destination.name, item: `${SITE_URL}/destination/${destination.id}` },
    ],
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const trip = `${destination.name} tour`;

  return (
    <div className="bg-[#FAF7F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      {/* Hero: photo, keyword h1 and the enquiry form on the first screen */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src={destination.heroImage}
          alt={`${heading} - ${destination.tagline}`}
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.94)_0%,rgba(74,14,53,0.84)_45%,rgba(74,14,53,0.3)_100%)]" />

        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/75">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li><Link href="/destinations" className="hover:text-white hover:underline">Destinations</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-white">{destination.name}</li>
            </ol>
          </nav>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="min-w-0 text-white">
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>{heading}</span>
            </h1>
            <p className="rh-line mt-4 font-serif text-xl italic text-[#FFA000]" style={{ '--i': 1 } as React.CSSProperties}>
              {destination.tagline}
            </p>
            <p className="rh-line mt-5 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--i': 2 } as React.CSSProperties}>
              {destination.overview}
            </p>
            <dl className="rh-line mt-7 grid max-w-xl gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2" style={{ '--i': 3 } as React.CSSProperties}>
              <div>
                <dt className="text-white/65">State</dt>
                <dd className="font-semibold">{destination.state}</dd>
              </div>
              <div>
                <dt className="text-white/65">Best months</dt>
                <dd className="font-semibold text-[#FFA000]">{bestTime}</dd>
              </div>
            </dl>
          </div>

          <LeadForm
            source={`Destination page hero form: ${destination.id}`}
            trip={trip}
            title={`Plan your ${destination.name} trip`}
            className="rh-card"
          />
        </div>
      </section>

      {/* Places to see */}
      <section aria-labelledby="sights-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="min-w-0">
            <h2 id="sights-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Top iconic sights &amp; experiences in {destination.name}
            </h2>
            <ul className="mt-8 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
              {destination.topAttractions.map((att) => (
                <li key={att.name} className="py-5">
                  <h3 className="font-serif text-xl font-semibold text-[#4A0E35]">{att.name}</h3>
                  <p className="mt-1.5 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">{att.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            {photos.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {photos.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${destination.name} photo ${i + 1}`}
                    loading="lazy"
                    className={`w-full rounded-xl object-cover ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}
                  />
                ))}
              </div>
            )}
            <h2 className="mt-10 font-serif text-2xl font-semibold leading-tight text-[#4A0E35] md:text-3xl">
              Cultural heritage &amp; timeless significance
            </h2>
            <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">{destination.culturalSignificance}</p>
          </div>
        </div>
      </section>

      {/* Best time to visit, travel tips and cars */}
      <section aria-labelledby="when-h" className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="min-w-0">
            <h2 id="when-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Best time to visit {destination.name}
            </h2>
            <p className="mt-5 font-serif text-2xl font-semibold text-[#24131E]">{bestTime}</p>
            <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">{destination.bestTimeToVisit}</p>
            <h3 className="mt-8 font-serif text-xl font-semibold text-[#4A0E35]">Climate &amp; seasonal guide</h3>
            <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">{destination.climateInfo}</p>
          </div>

          <div className="min-w-0">
            <h2 className="font-serif text-2xl font-semibold leading-tight text-[#4A0E35] md:text-3xl">
              Insider travel tips &amp; route advice
            </h2>
            <ul className="mt-5 space-y-3">
              {destination.travelTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#5C4452]">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                  <span className="max-w-[68ch]">{tip}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-serif text-xl font-semibold text-[#4A0E35]">Recommended cars for this region</h3>
            <ul className="mt-3 divide-y divide-[#F0E4E9] border-y border-[#F0E4E9] text-[15px] text-[#24131E]">
              {destination.recommendedVehicles.map((v) => (
                <li key={v} className="py-2.5">{v}</li>
              ))}
            </ul>
            <Link href="/taxi" className="mt-4 inline-block text-[15px] font-semibold text-[#A53A0C] hover:underline">
              See the taxi fleet and routes
            </Link>
          </div>
        </div>
      </section>

      {/* Tours for this region, as rows with thumbnails */}
      {relatedTours.length > 0 && (
        <section aria-labelledby="tours-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 id="tours-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
                Curated tour packages featuring {destination.name}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
                Private, chauffeur-driven itineraries from Delhi with flexible dates. Open one for the day-by-day plan.
              </p>
            </div>
            <Link href="/tours" className="whitespace-nowrap text-[15px] font-semibold text-[#A53A0C] hover:underline">
              All tour packages
            </Link>
          </div>

          <ul className="mt-10 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {relatedTours.map((tour) => (
              <li key={tour.id}>
                <Link
                  href={`/tour/${tour.id}`}
                  className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-white sm:gap-6"
                >
                  <img
                    src={thumb(tour.heroImage)}
                    alt=""
                    loading="lazy"
                    className="h-16 w-20 shrink-0 rounded-lg object-cover sm:h-20 sm:w-28"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-lg font-semibold leading-snug text-[#4A0E35] group-hover:text-[#A53A0C] sm:text-xl">
                      {tour.title}
                    </span>
                    <span className="mt-1 block text-sm text-[#735467] sm:hidden">{shortDuration(tour.duration)}</span>
                    <span className="mt-1 hidden max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452] sm:line-clamp-1">
                      {tour.tagline}
                    </span>
                    <span className="mt-1 block truncate text-sm text-[#735467]">{tour.destinations.join(', ')}</span>
                  </span>
                  <span className="hidden shrink-0 text-[15px] text-[#5C4452] sm:block">{shortDuration(tour.duration)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ: answer-first, mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              {destination.name} tour questions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Anything else? Ask on{' '}
              <a
                href={whatsappLink(`Namaste Rangrez Holidays, I have a question about a ${destination.name} trip.`)}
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
            {faqs.map((f, i) => (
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
      </section>

      {/* Closing request: the same form, on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Experience {destination.name} privately
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Send your dates and who is travelling. We send a day-by-day plan with hotels, the car and guides to your
              WhatsApp. No payment is needed to get a plan, and nothing is booked until you say yes.
            </p>
            <p className="mt-6 text-[15px] text-white/80">
              Other regions:{' '}
              {DESTINATIONS_DATA.filter((d) => d.id !== destination.id).map((d, i, arr) => (
                <span key={d.id}>
                  {i > 0 && (i === arr.length - 1 ? ' and ' : ', ')}
                  <Link href={`/destination/${d.id}`} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#FFA000]">
                    {d.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          </div>
          <LeadForm source={`Destination page closing form: ${destination.id}`} trip={trip} title="Send your trip request" />
        </div>
      </section>
    </div>
  );
};
