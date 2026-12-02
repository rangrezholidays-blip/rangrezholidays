import Link from 'next/link';
import { LeadForm } from '../components/LeadForm';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { TOUR_PACKAGES } from '../data/toursData';

const thumb = (url: string) => url.replace(/w=\d+/, 'w=240');
const shortTitle = (title: string) => title.split('—')[0].trim();
const shortDuration = (d: string) => d.replace(/\s*\(.*\)/, '');

export function DestinationsPage() {
  return (
    <div className="bg-[#FAF7F5]">
      {/* Hero: the headline and the enquiry form share the first screen. */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src="https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2000&auto=format&fit=crop"
          alt="A Rajasthan palace facade, one of the heritage sights on a North India tour"
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.94)_0%,rgba(74,14,53,0.84)_45%,rgba(74,14,53,0.3)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="min-w-0 text-white">
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>North India destinations</span>
              <span className="rh-line block" style={{ '--i': 1 } as React.CSSProperties}>for private tours from Delhi</span>
            </h1>
            <p className="rh-line mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--i': 2 } as React.CSSProperties}>
              Explore the timeless imperial monuments of Delhi, the marble of the Taj Mahal in Agra, the desert forts of
              Rajasthan, the Himalayan shrines of Uttarakhand and the hill towns of Himachal Pradesh. Every trip starts in
              Delhi, with your own car and driver.
            </p>
            <nav aria-label="Regions on this page" className="rh-line mt-7" style={{ '--i': 3 } as React.CSSProperties}>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                {DESTINATIONS_DATA.map((d) => (
                  <li key={d.id}>
                    <a href={`#${d.id}`} className="whitespace-nowrap text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#FFA000]">
                      {d.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <LeadForm source="Destinations index hero form" trip="Not sure yet, help me plan" className="rh-card" />
        </div>
      </section>

      {/* One block per region: photo, answer-first facts, sights, and its tours */}
      <div>
        {DESTINATIONS_DATA.map((dest, idx) => {
          const tours = TOUR_PACKAGES.filter((t) => dest.popularTours.includes(t.id));
          const reversed = idx % 2 === 1;
          return (
            <section
              key={dest.id}
              id={dest.id}
              aria-labelledby={`${dest.id}-h`}
              className={`scroll-mt-24 ${idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F5]'}`}
            >
              <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
                <div className={`min-w-0 ${reversed ? 'lg:order-2' : ''}`}>
                  <img
                    src={dest.heroImage}
                    alt={`${dest.name}, ${dest.state}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                  <p className="mt-3 text-sm text-[#735467]">{dest.tagline}</p>
                </div>

                <div className={`min-w-0 ${reversed ? 'lg:order-1' : ''}`}>
                  <h2 id={`${dest.id}-h`} className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
                    {dest.name}
                  </h2>

                  <dl className="mt-5 grid gap-x-8 gap-y-3 border-y border-[#EADBDF] py-4 text-[15px] sm:grid-cols-2">
                    <div>
                      <dt className="text-sm text-[#735467]">Best time to visit</dt>
                      <dd className="font-semibold text-[#24131E]">{dest.bestTimeToVisit.split('(')[0].trim()}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-[#735467]">Recommended car</dt>
                      <dd className="font-semibold text-[#24131E]">{dest.recommendedVehicles[0]}</dd>
                    </div>
                  </dl>

                  <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">{dest.overview}</p>

                  <h3 className="mt-7 font-serif text-xl font-semibold text-[#4A0E35]">Highlights in {dest.name}</h3>
                  <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#5C4452]">
                    {dest.topAttractions.slice(0, 4).map((a) => a.name).join(', ')}.
                  </p>

                  {tours.length > 0 && (
                    <>
                      <h3 className="mt-7 border-b border-[#E3D2D9] pb-2 font-serif text-xl font-semibold text-[#4A0E35]">
                        {dest.name} tours from Delhi
                      </h3>
                      <ul>
                        {tours.map((t) => (
                          <li key={t.id}>
                            <Link
                              href={`/tour/${t.id}`}
                              className="-mx-3 flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F6EEF1]"
                            >
                              <img src={thumb(t.heroImage)} alt="" loading="lazy" className="h-14 w-[4.5rem] shrink-0 rounded-lg object-cover" />
                              <span className="min-w-0 flex-1">
                                <span className="block font-semibold leading-snug text-[#24131E]">{shortTitle(t.title)}</span>
                                <span className="mt-0.5 block truncate text-sm text-[#735467]">{t.destinations.slice(0, 4).join(', ')}</span>
                              </span>
                              <span className="hidden shrink-0 text-sm text-[#5C4452] sm:block">{shortDuration(t.duration)}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                    <Link href={`/destination/${dest.id}`} className="whitespace-nowrap text-[#A53A0C] hover:underline">
                      {dest.name} travel guide and tours
                    </Link>
                    <a href="#plan" className="whitespace-nowrap text-[#4A0E35] hover:underline">
                      Plan a {dest.name} trip
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Getting around: links to taxis and all tours */}
      <section aria-labelledby="travel-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <h2 id="travel-h" className="max-w-3xl font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">
            Seamless intercity travel across all 5 key circuits
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#5C4452]">
            Whether you drive the Yamuna Expressway between Delhi and Agra or the mountain roads of Himachal and
            Uttarakhand, one car and driver stays with you for the whole trip. Combine regions, such as Agra with
            Rajasthan, and we plan the route between them.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
            <Link href="/tours" className="text-[#A53A0C] hover:underline">All tour packages</Link>
            <Link href="/golden-triangle-tour-packages" className="text-[#A53A0C] hover:underline">Golden Triangle tours</Link>
            <Link href="/taxi" className="text-[#A53A0C] hover:underline">Taxi service and cars</Link>
          </div>
        </div>
      </section>

      {/* Closing request: the same form, on the plum band */}
      <section id="plan" aria-labelledby="plan-h" className="scroll-mt-24 bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Not sure which region to pick?
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Tell us your dates and what you would like to see. We will suggest a route, the hotels, the car and the
              guides, and send it to your WhatsApp. Nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source="Destinations index closing form" title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
