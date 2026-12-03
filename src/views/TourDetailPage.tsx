'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Check, Expand, MessageCircle, Play, Plus, Share2, Volume2, VolumeX, X } from 'lucide-react';
import { TOUR_PACKAGES } from '../data/toursData';
import { LeadForm } from '../components/LeadForm';
import { useApp } from '../lib/app-context';
import { SITE_URL, TOUR_SEO } from '../data/seoData';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';
import { TourSectionNav } from '../components/tour/TourSectionNav';
import { TourCard } from '../components/home/TourExplorer';
import { Carousel } from '../components/home/Carousel';

/** Travel guides that answer the questions people ask before booking each kind of tour. */
const GUIDES_BY_CATEGORY: Record<string, { slug: string; title: string }[]> = {
  'golden-triangle': [
    { slug: 'golden-triangle-tour-itinerary', title: 'Golden Triangle tour: a 4 to 7 day itinerary' },
    { slug: 'taj-mahal-tickets-timings', title: 'Taj Mahal tickets, timings and rules' },
    { slug: 'things-to-do-in-jaipur', title: 'Best things to do in Jaipur' },
  ],
  'same-day': [
    { slug: 'same-day-agra-taj-mahal-tour-from-delhi', title: 'Same-day Agra tour from Delhi' },
    { slug: 'taj-mahal-sunrise-tour-from-delhi', title: 'Taj Mahal sunrise tour from Delhi' },
    { slug: 'delhi-to-agra-by-gatimaan-express', title: 'Delhi to Agra by Gatimaan Express' },
  ],
  rajasthan: [
    { slug: 'best-time-to-visit-rajasthan', title: 'Best time to visit Rajasthan' },
    { slug: 'rajasthan-tour-packages', title: 'How to plan a Rajasthan trip' },
    { slug: 'things-to-do-in-jaipur', title: 'Best things to do in Jaipur' },
  ],
  'char-dham': [
    { slug: 'char-dham-yatra-registration-2027', title: 'Char Dham Yatra registration 2027' },
    { slug: 'best-time-to-visit-kedarnath', title: 'Best time to visit Kedarnath' },
    { slug: 'do-dham-yatra-kedarnath-badrinath', title: 'Do Dham Yatra: Kedarnath and Badrinath' },
  ],
  uttarakhand: [
    { slug: 'rishikesh-travel-guide', title: 'Rishikesh travel guide' },
    { slug: 'nainital-mussoorie-trip-from-delhi', title: 'Nainital or Mussoorie from Delhi' },
    { slug: 'valley-of-flowers-trek', title: 'Valley of Flowers trek guide' },
  ],
  himachal: [
    { slug: 'best-time-to-visit-manali', title: 'Best time to visit Manali' },
    { slug: 'spiti-valley-travel-guide', title: 'Spiti Valley travel guide' },
    { slug: 'manali-me-ghumne-ki-jagah', title: 'Manali me ghumne ki jagah' },
  ],
};
const DEFAULT_GUIDES = [
  { slug: 'is-india-safe-for-tourists', title: 'Is India safe for tourists?' },
  { slug: 'private-car-with-driver-india', title: 'Private car with driver in India' },
  { slug: 'best-time-to-visit-india', title: 'Best time to visit India' },
];

const thumb = (url: string, w = 240) => url.replace(/w=\d+/, `w=${w}`);
const shortDuration = (d: string) => d.replace(/\s*\(.*\)/, '');

export const TourDetailPage: React.FC = () => {
  const { onOpenBooking } = useApp();
  const { tourId } = useParams<{ tourId: string }>();
  const [copiedLink, setCopiedLink] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [enlarged, setEnlarged] = useState<{ src: string; alt: string } | null>(null);

  // Escape closes whichever overlay is open.
  useEffect(() => {
    if (!showVideoModal && !enlarged) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowVideoModal(false);
        setEnlarged(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showVideoModal, enlarged]);

  const tour = TOUR_PACKAGES.find((t) => t.id === tourId);

  if (!tour) {
    return (
      <div className="flex min-h-[70vh] flex-col items-start justify-center bg-[#FAF7F5] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <h1 className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">Tour package not found</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#5C4452]">
            The tour you are looking for is not available or may have been updated.
          </p>
          <Link href="/tours" className="mt-6 inline-block font-semibold text-[#A53A0C] hover:underline">
            Browse all tour packages
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = [tour.heroImage, ...(tour.gallery || [])];

  // Related tours: same category first, then the Golden Triangle as the common fallback.
  const relatedTours = TOUR_PACKAGES.filter(
    (t) => t.id !== tour.id && (t.category === tour.category || t.category === 'golden-triangle')
  )
    .sort((a, b) => Number(b.category === tour.category) - Number(a.category === tour.category))
    .concat(TOUR_PACKAGES.filter((t) => t.id !== tour.id && t.category !== tour.category && t.category !== 'golden-triangle'))
    .slice(0, 8);
  const guides = GUIDES_BY_CATEGORY[tour.category] ?? DEFAULT_GUIDES;
  const navItems = [
    { id: 'photos', label: 'Photos' },
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'inclusions', label: 'Inclusions' },
    ...(tour.faq?.length ? [{ id: 'faq', label: 'FAQ' }] : []),
  ];

  const tourUrl = `${SITE_URL}/tour/${tour.id}`;
  const hasOwnVideo = Boolean(tour.videoUrl);
  const tourLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        '@id': `${tourUrl}#trip`,
        name: tour.title,
        description: tour.overview,
        url: tourUrl,
        image: [tour.heroImage, ...(tour.gallery || [])].slice(0, 4),
        touristType: tour.travelStyles?.length ? tour.travelStyles : undefined,
        itinerary: {
          '@type': 'ItemList',
          numberOfItems: tour.itinerary.length,
          itemListElement: tour.itinerary.map((d) => ({
            '@type': 'ListItem',
            position: d.day,
            name: `Day ${d.day}: ${d.title}`,
            description: d.description,
          })),
        },
        provider: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Tour Packages', item: `${SITE_URL}/tours` },
          { '@type': 'ListItem', position: 3, name: tour.title, item: tourUrl },
        ],
      },
      ...(tour.faq && tour.faq.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: tour.faq.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const facts = [
    { label: 'Length', value: shortDuration(tour.duration) },
    { label: 'Tour type', value: tour.tourType },
    { label: 'Group', value: tour.groupSize },
    { label: 'Best time', value: tour.bestTimeToVisit },
  ];

  const h2 = 'font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl';

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tourLd) }} />

      {/* Hero: title, route and key facts over the tour's own photo */}
      <section data-anim="hero-parallax" className="relative isolate overflow-hidden bg-[#24061A] text-white">
        <div data-hero-media className="absolute -top-[7%] left-0 -z-10 h-[115%] w-full">
          <img
            src={tour.heroImage}
            alt={tour.title}
            fetchPriority="high"
            className="rh-photo h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.95)_0%,rgba(74,14,53,0.85)_50%,rgba(74,14,53,0.35)_100%)]" />

        <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 md:pb-20 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <nav aria-label="Breadcrumb" className="min-w-0 text-sm text-white/75">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li>
                  <Link href="/" className="hover:text-white hover:underline">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/tours" className="hover:text-white hover:underline">Tour Packages</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="min-w-0 truncate text-white">{tour.title}</li>
              </ol>
            </nav>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
            >
              {copiedLink ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
              <span aria-live="polite">{copiedLink ? 'Link copied' : 'Share this tour'}</span>
            </button>
          </div>

          <div className="mt-10 max-w-3xl md:mt-14">
            <h1 className="rh-line font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl" style={{ '--i': 0 } as React.CSSProperties}>
              {TOUR_SEO[tour.id]?.h1 ?? tour.title}
            </h1>
            <p className="rh-line mt-5 max-w-2xl text-lg leading-relaxed text-white/85" style={{ '--i': 1 } as React.CSSProperties}>
              {tour.tagline}
            </p>
            <p className="rh-line mt-5 max-w-2xl text-[15px] leading-relaxed text-white/90" style={{ '--i': 2 } as React.CSSProperties}>
              <span className="font-semibold text-[#FFA000]">Route: </span>
              {tour.destinations.join(', ')}
            </p>
          </div>

          <dl
            className="rh-line mt-10 grid max-w-4xl gap-x-8 gap-y-5 border-t border-white/20 pt-6 text-[15px] sm:grid-cols-2 lg:grid-cols-4"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {facts.map((f) => (
              <div key={f.label} className="min-w-0">
                <dt className="text-sm text-white/65">{f.label}</dt>
                <dd className="mt-1 font-semibold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="rh-line mt-8 flex flex-wrap items-center gap-3" style={{ '--i': 4 } as React.CSSProperties}>
            <a
              href="#enquire"
              className="rounded-lg bg-[#F05A28] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#D9481A]"
            >
              Get this plan for your dates
            </a>
            <a
              href={whatsappLink(`Namaste Rangrez Holidays, I am interested in ${tour.title} (${tour.duration}). Please share details.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/35 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
            </a>
            {hasOwnVideo && (
              <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                className="inline-flex items-center gap-2 px-2 py-3 text-[15px] font-semibold text-white/90 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                <Play className="h-4 w-4" aria-hidden="true" /> Watch the video
              </button>
            )}
          </div>
        </div>
      </section>

      <TourSectionNav items={navItems} />

      {/* Main column + sticky enquiry sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div className="min-w-0 space-y-16 md:space-y-20">
            {/* Gallery: one large photo, the rest as tiles. Each opens full size. */}
            <section id="photos" aria-label={`${tour.title} photos`} className="scroll-mt-40">
              <div data-anim="stagger" className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:grid-rows-2 sm:gap-3">
                {galleryImages.slice(0, 5).map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setEnlarged({ src, alt: `${tour.title}, photo ${i + 1}` })}
                    className={`group relative overflow-hidden rounded-xl bg-[#EADBDF] ${
                      i === 0 ? 'col-span-2 aspect-[16/10] sm:row-span-2 sm:aspect-auto' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={i === 0 ? src : thumb(src, 600)}
                      alt={`${tour.title}, photo ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    {i === 0 && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#24061A]/75 px-3 py-1.5 text-sm font-semibold text-white">
                        <Expand className="h-4 w-4" aria-hidden="true" /> View larger
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Overview and highlights */}
            <section id="overview" aria-labelledby="overview-h" className="scroll-mt-40">
              <h2 id="overview-h" className={h2}>Tour Overview &amp; Experience</h2>
              <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-[#4E3143]">{tour.overview}</p>

              <h3 className="mt-10 font-serif text-2xl font-semibold text-[#4A0E35]">Tour highlights</h3>
              <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
                {tour.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-3 border-b border-[#EADBDF] py-3.5 text-[15px] leading-relaxed text-[#4E3143]">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                    {hl}
                  </li>
                ))}
              </ul>

              {tour.itinerary.length > 1 && (
                <div className="mt-10 rounded-2xl border border-[#EADBDF] bg-white p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#4A0E35]">Itinerary at a glance</h3>
                  <ol data-anim="stagger" className="mt-4 grid gap-x-8 sm:grid-cols-2">
                    {tour.itinerary.map((d) => (
                      <li key={d.day}>
                        <a href={`#day-${d.day}`} className="group flex items-baseline gap-3 border-b border-[#F0E4E9] py-2.5 text-[15px]">
                          <span className="w-14 shrink-0 font-semibold text-[#A53A0C]">Day {d.day}</span>
                          <span className="min-w-0 text-[#4E3143] group-hover:text-[#4A0E35] group-hover:underline">{d.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {hasOwnVideo && (
                <button
                  type="button"
                  onClick={() => setShowVideoModal(true)}
                  className="group mt-10 flex w-full items-center gap-5 rounded-xl border border-[#E3D2D9] bg-white p-3 text-left transition-colors hover:border-[#4A0E35]"
                >
                  <span className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-[#24061A]">
                    <img src={thumb(tour.videoPoster || tour.heroImage, 320)} alt="" loading="lazy" className="h-full w-full object-cover opacity-80" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90">
                        <Play className="h-4 w-4 fill-[#4A0E35] text-[#4A0E35]" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-xl font-semibold text-[#4A0E35] group-hover:text-[#A53A0C]">
                      Watch a short video of the route
                    </span>
                    <span className="mt-1 block text-[15px] text-[#5C4452]">The sights and the drive on this itinerary.</span>
                  </span>
                </button>
              )}
            </section>

            {/* Day-by-day itinerary: a real sequence, so a numbered timeline */}
            <section id="itinerary" aria-labelledby="itinerary-h" className="scroll-mt-40">
              <h2 id="itinerary-h" className={h2}>Day-by-Day Detailed Itinerary &amp; Attractions</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#5C4452]">
                {tour.itinerary.length === 1
                  ? 'Full-day plan with timings, stops and sights. Every stop can be changed to suit you.'
                  : `${tour.itinerary.length}-day plan with overnight stays, stops and sights. Every day can be changed to suit you.`}
              </p>

              <ol className="mt-10">
                {tour.itinerary.map((item, idx) => {
                  const last = idx === tour.itinerary.length - 1;
                  return (
                    <li key={item.day} id={`day-${item.day}`} data-anim="fade" className="relative scroll-mt-40 grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-6">
                      {/* Marker and connecting line */}
                      <div className="relative flex justify-center">
                        <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#4A0E35] font-serif text-lg font-semibold text-white sm:h-14 sm:w-14 sm:text-2xl">
                          {item.day}
                        </span>
                        {!last && <span aria-hidden="true" className="absolute bottom-0 top-11 w-px bg-[#E3D2D9] sm:top-14" />}
                      </div>

                      <article className={`min-w-0 ${last ? '' : 'pb-12'}`}>
                        <h3 className="pt-1.5 font-serif text-2xl font-semibold leading-snug text-[#4A0E35] sm:pt-3">
                          <span className="sr-only">Day {item.day}: </span>
                          {item.title}
                        </h3>
                        {item.overnight && (
                          <p className="mt-1.5 text-[15px] text-[#735467]">
                            <span className="font-semibold text-[#4A0E35]">Overnight:</span> {item.overnight}
                          </p>
                        )}

                        {item.image && (
                          <figure className="mt-5">
                            <button
                              type="button"
                              onClick={() => setEnlarged({ src: item.image!, alt: item.imageCaption || item.title })}
                              className="group block w-full overflow-hidden rounded-xl bg-[#EADBDF]"
                            >
                              <img
                                src={item.image}
                                alt={item.imageCaption || item.title}
                                loading="lazy"
                                className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                            </button>
                            {item.imageCaption && (
                              <figcaption className="mt-2 text-sm text-[#735467]">{item.imageCaption}</figcaption>
                            )}
                          </figure>
                        )}

                        <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-[#4E3143] sm:text-base">{item.description}</p>

                        {item.activities && item.activities.length > 0 && (
                          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                            {item.activities.map((act) => (
                              <li key={act} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#5C4452]">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-[#A53A0C]" aria-hidden="true" />
                                {act}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Inclusions and exclusions */}
            <section id="inclusions" aria-labelledby="inclusions-h" className="scroll-mt-40">
              <h2 id="inclusions-h" className={h2}>What this tour includes</h2>
              <div data-anim="stagger" className="mt-8 grid gap-10 md:grid-cols-2">
                <div>
                  <h3 className="border-b-2 border-[#4A0E35] pb-3 font-serif text-xl font-semibold text-[#4A0E35]">What’s Included</h3>
                  <ul>
                    {tour.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 border-b border-[#EADBDF] py-3 text-[15px] leading-relaxed text-[#4E3143]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#0F7A4D]" aria-hidden="true" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="border-b-2 border-[#E3D2D9] pb-3 font-serif text-xl font-semibold text-[#4A0E35]">Exclusions</h3>
                  <ul>
                    {tour.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-3 border-b border-[#EADBDF] py-3 text-[15px] leading-relaxed text-[#5C4452]">
                        <X className="mt-1 h-4 w-4 shrink-0 text-[#9A2E0C]" aria-hidden="true" />
                        {exc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* FAQ: same text as the FAQPage JSON-LD above */}
            {tour.faq && tour.faq.length > 0 && (
              <section id="faq" aria-labelledby="faq-h" className="scroll-mt-40">
                <h2 id="faq-h" className={h2}>{tour.title}: Frequently Asked Questions</h2>
                <div className="mt-8 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
                  {tour.faq.map((f, i) => (
                    <details key={f.question} className="rh-faq group" open={i === 0}>
                      <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                        <h3 className="font-serif text-xl font-semibold text-[#4A0E35]">{f.question}</h3>
                        <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
                      </summary>
                      <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.answer}</p>
                    </details>
                  ))}
                </div>
                <p className="mt-6 text-[15px] text-[#5C4452]">
                  Another question?{' '}
                  <button
                    type="button"
                    onClick={() => onOpenBooking(tour.title)}
                    className="font-semibold text-[#A53A0C] underline underline-offset-4 hover:no-underline"
                  >
                    Send an enquiry
                  </button>{' '}
                  or call{' '}
                  <a href={PHONE_TEL} className="whitespace-nowrap font-semibold text-[#4A0E35] hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </section>
            )}
          </div>

          {/* Sticky enquiry */}
          <aside id="enquire" className="scroll-mt-40 print:hidden">
            <div className="rounded-2xl border border-[#EADBDF] bg-white p-5 shadow-[0_24px_60px_-30px_rgba(74,14,53,0.35)] sm:p-6 lg:sticky lg:top-40">
              <dl className="mb-5 grid grid-cols-2 gap-3 border-b border-[#F0E4E9] pb-5 text-[15px]">
                <div>
                  <dt className="text-sm text-[#735467]">Length</dt>
                  <dd className="mt-0.5 font-semibold text-[#4A0E35]">{shortDuration(tour.duration)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-[#735467]">Car</dt>
                  <dd className="mt-0.5 font-semibold text-[#4A0E35]">Private, with driver</dd>
                </div>
              </dl>
              <LeadForm
                tone="plain"
                source={`Tour page: ${tour.id}`}
                trip={tour.title}
                title="Get this plan for your dates"
                note="Private tour, changed to suit you. We reply on WhatsApp with the plan and a quote, usually the same day."
              />
            </div>
          </aside>
        </div>
      </div>

      {/* Related tours */}
      {relatedTours.length > 0 && (
        <section aria-labelledby="related-h" className="border-t border-[#EADBDF] bg-white print:hidden">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 id="related-h" className={h2}>Related tour packages</h2>
              <Link href="/tours" className="whitespace-nowrap text-[15px] font-semibold text-[#A53A0C] hover:underline">
                All tour packages
              </Link>
            </div>
            <div className="mt-8">
              <Carousel label="Related tour packages" trackClassName="gap-5">
                {relatedTours.map((t) => (
                  <div key={t.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]">
                    <TourCard tour={t} />
                  </div>
                ))}
              </Carousel>
            </div>

            <h3 className="mt-16 font-serif text-2xl font-semibold text-[#4A0E35]">Read before you go</h3>
            <ul data-anim="stagger" className="mt-4 grid gap-x-10 md:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug} className="border-b border-[#EADBDF]">
                  <a href={`/blog/${g.slug}`} className="group flex items-baseline justify-between gap-4 py-4">
                    <span className="font-semibold leading-snug text-[#24131E] group-hover:text-[#A53A0C]">{g.title}</span>
                    <span className="shrink-0 text-sm font-semibold text-[#A53A0C]">Guide</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Closing request on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35] print:hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Tell us your dates for this tour. We will plan the rest.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Tell us when you want to travel and who is coming. We send the day-by-day plan, hotels, car and guides to
              your WhatsApp. No payment is needed to get a plan, and nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source={`Tour page closing form: ${tour.id}`} trip={tour.title} title="Send your trip request" />
        </div>
      </section>

      {/* Video modal */}
      {showVideoModal && hasOwnVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${tour.title} video`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-[#24061A]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-white">
              <span className="min-w-0 truncate text-[15px] font-semibold">{tour.title}</span>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsVideoMuted(!isVideoMuted)}
                  aria-label={isVideoMuted ? 'Unmute video' : 'Mute video'}
                  className="rounded-full p-2 text-white transition-colors hover:bg-white/15"
                >
                  {isVideoMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowVideoModal(false)}
                  aria-label="Close video"
                  className="rounded-full p-2 text-white transition-colors hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <video
              src={tour.videoUrl}
              poster={tour.videoPoster || tour.heroImage}
              autoPlay
              controls
              muted={isVideoMuted}
              playsInline
              className="aspect-video w-full bg-black object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[15px] text-white/80">
              <span>Like the look of it? Get the plan for your dates.</span>
              <button
                type="button"
                onClick={() => {
                  setShowVideoModal(false);
                  onOpenBooking(tour.title);
                }}
                className="rounded-lg bg-[#F05A28] px-4 py-2.5 font-semibold text-white transition-colors hover:bg-[#D9481A]"
              >
                Enquire about this tour
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photo lightbox */}
      {enlarged && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlarged.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setEnlarged(null)}
        >
          <button
            type="button"
            onClick={() => setEnlarged(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/90"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={thumb(enlarged.src, 1600)}
            alt={enlarged.alt}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
