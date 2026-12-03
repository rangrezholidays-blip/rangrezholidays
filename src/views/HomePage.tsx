import Link from 'next/link';
import { MessageCircle, Phone, Plus } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { TOUR_PACKAGES } from '../data/toursData';
import { TAXI_ROUTES } from '../data/taxiRoutesData';
import { OFFERS } from '../data/offersData';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { TRAVEL_STYLES_DATA } from '../data/travelStylesData';
import { HOME_FAQ, HOME_TAXI_ROUTES, HOME_TOUR_GROUPS } from '../data/homeContent';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';
import { HeroVideo } from '../components/home/HeroVideo';
import { TripSearch } from '../components/home/TripSearch';
import { TourExplorer } from '../components/home/TourExplorer';
import { FleetRow } from '../components/home/FleetRow';
import { BannerCarousel } from '../components/home/BannerCarousel';
import { HeroCtas } from '../components/home/HeroCtas';

const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;
const sized = (url: string, w: number) => url.replace(/w=\d+/, `w=${w}`);
const tour = (id: string) => TOUR_PACKAGES.find((t) => t.id === id)!;
const v = (i: number) => ({ '--i': i }) as React.CSSProperties;

const PROMISES = [
  'Private car and driver, never shared',
  'Licensed guides at the main sights',
  'Delhi airport pickup on request',
  'Hotels you approve before you book',
  'On WhatsApp for your whole trip',
  'No payment needed to get a plan',
];

const FEATURED = [
  {
    href: '/golden-triangle-tour-packages',
    title: 'Golden Triangle tour packages',
    text: 'Delhi, Agra and Jaipur in 3, 4, 5 or 6 days. The Taj Mahal at sunrise, Fatehpur Sikri and Amber Fort, with one driver for the whole loop.',
    image: img('1548013146-72479768bada', 1400),
    alt: 'The Taj Mahal framed by a carved gateway in Agra',
  },
  {
    href: '/tour/same-day-agra-taj-mahal',
    title: 'Same-day Taj Mahal tour from Delhi',
    text: 'Leave Delhi early, see the Taj Mahal and Agra Fort with a guide, and be back the same night. By car, or with the Gatimaan Express.',
    image: img('1585135497273-1a86b09fe70e', 1400),
    alt: 'The Taj Mahal seen from the gardens',
  },
];

const WHY = [
  {
    title: 'Your own car and driver',
    text: 'One private, air-conditioned car and the same driver from the first pickup to the last drop. Nobody else joins your tour.',
    image: img('1549399542-7e3f8b79c341', 700),
    alt: 'A Toyota Innova on an open highway',
  },
  {
    title: 'A plan built around your dates',
    text: 'Tell us when you land, how fast you like to travel and what you want to see. The itinerary follows you, not a fixed departure.',
    image: img('1477587458883-47145ed94245', 700),
    alt: 'Mehrangarh Fort above the blue city of Jodhpur',
  },
  {
    title: 'Hotels you approve',
    text: 'Standard, 4-star, 5-star or heritage havelis. You see the hotel names before anything is booked, and can swap any of them.',
    image: img('1615836245337-f5b9b2303f10', 700),
    alt: 'City Palace on Lake Pichola in Udaipur',
  },
  {
    title: 'Guides who know the stories',
    text: 'Licensed local guides at the Taj Mahal, Agra Fort, Amber Fort and the other main sights, so you see more than the photo spot.',
    image: img('1599661046289-e31897846e41', 700),
    alt: 'Hawa Mahal in Jaipur',
  },
  {
    title: 'A real person on WhatsApp',
    text: 'Plan with us on WhatsApp before you fly, and keep the same chat open for the whole trip in case anything needs changing.',
    image: img('1587474260584-136574528ed5', 700),
    alt: 'India Gate in New Delhi',
  },
];

const STYLE_IDS = ['family', 'honeymoon', 'solo', 'corporate'] as const;
/** Homepage-only photo swaps where the data photo repeats another tile or does not show India. */
const STYLE_PHOTO: Record<string, string> = { family: img('1548013146-72479768bada', 700) };
const DEST_PHOTO: Record<string, string> = { himachal: img('1605649487212-47bdab064df7', 800) };
const STYLE_LABEL: Record<string, { label: string; text: string }> = {
  family: { label: 'Family tours', text: 'Gentle pacing, roomy cars and hotels that suit children and grandparents.' },
  honeymoon: { label: 'Honeymoon packages', text: 'Lake palaces, mountain stays and the romantic extras you ask for.' },
  solo: { label: 'Solo trips', text: 'A private driver and a planner on WhatsApp, so you are never on your own.' },
  corporate: { label: 'Corporate trips', text: 'Offsites, team outings and airport transfers for groups of any size.' },
};

const GUIDES = [
  { slug: 'golden-triangle-tour-itinerary', title: 'Golden Triangle tour: a 4 to 7 day itinerary', image: img('1524492412937-b28074a5d7da', 720) },
  { slug: 'same-day-agra-taj-mahal-tour-from-delhi', title: 'Same-day Agra tour from Delhi: the Taj Mahal in a day', image: img('1564507592333-c60657eea523', 720) },
  { slug: 'best-time-to-visit-india', title: 'Best time to visit India, month by month', image: img('1599661046289-e31897846e41', 720) },
  { slug: 'is-india-safe-for-tourists', title: 'Is India safe for tourists? An honest guide', image: img('1548013146-72479768bada', 720) },
  { slug: 'private-car-with-driver-india', title: 'Private car with driver in India: how it works', image: img('1549399542-7e3f8b79c341', 720) },
  { slug: 'india-itinerary-2-weeks', title: 'Two weeks in India: three day-by-day routes', image: img('1477587458883-47145ed94245', 720) },
];

const STEPS = [
  { title: 'Send your dates', text: 'Use the form, WhatsApp or a call. Tell us where you want to go, when, and who is travelling.' },
  { title: 'Get your plan and quote', text: 'A day-by-day plan with hotels, car and guides, usually the same day. Change anything you like.' },
  { title: 'Travel with your own driver', text: 'We meet you in Delhi or at the airport and stay on WhatsApp for the whole trip.' },
];

export function HomePage() {
  const now = Date.now();
  const offerLive = (o: (typeof OFFERS)[number]) => !o.expires || now < Date.parse(`${o.expires}T23:59:59+05:30`);
  const newYear = OFFERS.find((o) => o.id === 'new-year-tour-offer');
  const newYearLive = newYear ? offerLive(newYear) && Boolean(newYear.expires) : false;
  const offers = OFFERS.filter(offerLive);
  const routes = HOME_TAXI_ROUTES.map((id) => TAXI_ROUTES.find((r) => r.id === id)!).filter(Boolean);
  const styles = STYLE_IDS.map((id) => TRAVEL_STYLES_DATA.find((s) => s.id === id)!).filter(Boolean);
  const [d0, ...dRest] = DESTINATIONS_DATA;

  return (
    <div className="bg-[#FAF7F5]">
      {/* ── Hero: centred headline, search and the three ways to reach us ── */}
      <section data-anim="hero-parallax" className="relative isolate overflow-hidden bg-[#24061A]">
        <HeroVideo
          poster={img('1564507592333-c60657eea523', 2000)}
          alt="The Taj Mahal and its reflecting pool in Agra"
          src="/tajmahal.mp4"
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(36,6,26,0.55)_0%,rgba(36,6,26,0.82)_70%,rgba(36,6,26,0.92)_100%)]" />

        <div className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-5xl flex-col items-center justify-center px-4 pb-16 pt-14 text-center sm:px-6 md:pt-20 lg:px-8 lg:pb-24">
          <div data-hero-copy className="flex w-full flex-col items-center text-white">
            <h1 className="font-serif text-[2.8rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[5.25rem]">
              <span className="rh-line block" style={v(0)}>Private India tours</span>
              <span className="rh-line block text-[#FFB547]" style={v(1)}>with your own driver</span>
            </h1>
            <p className="rh-line mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl" style={v(3)}>
              The Taj Mahal, Rajasthan and the Himalayas. We meet you at Delhi airport and plan every day around you.
            </p>
            <div className="rh-line relative z-20 mt-9 w-full max-w-xl" style={v(4)}>
              <TripSearch centered />
            </div>
            <div className="rh-line mt-8" style={v(5)}>
              <HeroCtas />
            </div>
          </div>
        </div>
      </section>

      {/* ── What every trip includes, as a moving ribbon ── */}
      <div className="overflow-hidden border-b border-[#EADBDF] bg-white py-4" aria-label="What every tour includes">
        <div className="rh-marquee flex w-max gap-10">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-10">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-center gap-3 whitespace-nowrap text-[15px] font-semibold text-[#4A0E35]">
                  <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-[#F05A28]" />
                  {p}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {newYear && newYearLive && (
        <Link href={`/offers/${newYear.id}`} className="group block bg-[#FFA000] text-[#24061A] transition-colors hover:bg-[#FFB124]">
          <span className="mx-auto flex max-w-7xl flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3.5 sm:px-6 lg:px-8">
            <strong className="font-serif text-xl font-semibold">New Year offer: 25% off every tour and taxi</strong>
            <span className="text-[15px]">Book by 31 December 2026, travel 20 December to 15 January.</span>
            <span className="text-[15px] font-semibold underline underline-offset-4 group-hover:no-underline">See the offer</span>
          </span>
        </Link>
      )}

      {/* ── Find your next trip: filter chips and a swipeable card row ── */}
      <section aria-labelledby="tours-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 id="tours-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Tour packages from Delhi
            </h2>
            <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Every tour starts in Delhi and is private. Pick a type of trip, open one for the day-by-day plan, then send
              us your dates for a quote.
            </p>
          </div>
          <Link href="/tours" className="whitespace-nowrap text-[15px] font-semibold text-[#A53A0C] hover:underline">
            See all tours
          </Link>
        </div>
        <div className="mt-10">
          <TourExplorer />
        </div>

        {/* The two tours most people ask for */}
        <div data-anim="stagger" className="mt-16 grid gap-6 md:grid-cols-2">
          {FEATURED.map((f) => (
            <Link key={f.href} href={f.href} className="group relative block overflow-hidden rounded-2xl bg-[#24061A]">
              <span data-anim="parallax" className="block overflow-hidden">
                <img src={f.image} alt={f.alt} loading="lazy" className="aspect-[16/10] w-full object-cover opacity-90" />
              </span>
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(36,6,26,0.92)_100%)]" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <span className="block font-serif text-2xl font-semibold leading-tight sm:text-3xl">{f.title}</span>
                <span className="mt-2 block max-w-md text-[15px] leading-relaxed text-white/85">{f.text}</span>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition-colors group-hover:bg-[#F05A28]">
                  See the itineraries
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* Keyword-led lists, grouped the way people search */}
        <div data-anim="stagger" className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {HOME_TOUR_GROUPS.map((g) => (
            <div key={g.region}>
              <h3 className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-[#E3D2D9] pb-3 font-serif text-2xl font-semibold text-[#4A0E35]">
                {g.region}
                <Link href={g.href} className="whitespace-nowrap font-sans text-sm font-semibold text-[#A53A0C] hover:underline">
                  {g.region === 'Day trips from Delhi' ? 'All tours' : `About ${g.region}`}
                </Link>
              </h3>
              <ul>
                {g.tours.map(({ id, label }) => {
                  const t = tour(id);
                  return (
                    <li key={id}>
                      <Link href={`/tour/${id}`} className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white">
                        <span className="h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                          <img src={sized(t.heroImage, 240)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold leading-snug text-[#24131E] group-hover:text-[#A53A0C]">{label}</span>
                          <span className="mt-0.5 block truncate text-sm text-[#735467]">{t.destinations.slice(0, 4).join(', ')}</span>
                        </span>
                        <span className="hidden shrink-0 text-sm text-[#5C4452] sm:block">{t.duration.replace(/\s*\(.*\)/, '')}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Cinematic tour banners ── */}
      <div className="border-t border-[#EADBDF] bg-white">
        <BannerCarousel />
      </div>

      {/* ── Destinations: photo mosaic ── */}
      <section aria-labelledby="dest-h" className="bg-[#24061A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 id="dest-h" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Where we take you in North India
              </h2>
              <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-white/75">
                Five regions we know road by road, from the Mughal cities to the Himalayan shrines.
              </p>
            </div>
            <Link href="/destinations" className="whitespace-nowrap text-[15px] font-semibold text-[#FFB547] hover:underline">
              All destinations
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {[d0, ...dRest].map((d, i) => (
              <Link
                key={d.id}
                href={`/destination/${d.id}`}
                data-anim="clip"
                className={`group relative block overflow-hidden rounded-2xl ${i === 0 ? 'min-h-[320px] md:col-span-2 md:row-span-2 md:min-h-[540px]' : 'min-h-[240px]'}`}
              >
                <img
                  src={DEST_PHOTO[d.id] ?? sized(d.heroImage, i === 0 ? 1400 : 800)}
                  alt={`${d.name}, ${d.state}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.08]"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,6,26,0)_40%,rgba(36,6,26,0.9)_100%)]" />
                <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className={`block font-serif font-semibold leading-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{d.name}</span>
                  <span className="mt-1 block max-w-md text-[15px] leading-snug text-white/80">{d.tagline.split(/\s[—–-]\s/)[0]}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Rangrez: a still grid you can read; swipe row on phones ── */}
      <section aria-labelledby="why-h" className="bg-[#FAF7F5]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="why-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Why travellers plan with Rangrez
            </h2>
            <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              A private tour should feel like travelling with a friend who lives here. This is how we make it work.
            </p>
          </div>
          <div
            data-anim="stagger"
            className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3"
          >
            {WHY.map((w) => (
              <article key={w.title} className="group w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#EADBDF] bg-white md:w-auto">
                <div className="overflow-hidden">
                  <img src={w.image} alt={w.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#4A0E35]">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#5C4452]">{w.text}</p>
                </div>
              </article>
            ))}
            <article className="flex w-[82%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-[#4A0E35] p-8 text-white md:w-auto">
              <div>
                <p className="font-serif text-3xl font-semibold leading-tight">Ready when you are. Plans are free.</p>
                <p className="mt-3 leading-relaxed text-white/75">Send your dates and get a day-by-day plan with hotels, car and guides.</p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={whatsappLink('Hi Rangrez Holidays, I would like a trip plan.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F05A28] px-6 py-3 font-semibold transition-colors hover:bg-[#D9481A]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Plan on WhatsApp
                </a>
                <a href={PHONE_TEL} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold transition-colors hover:bg-white hover:text-[#4A0E35]">
                  <Phone className="h-5 w-5" aria-hidden="true" /> {PHONE_DISPLAY}
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Travel styles ── */}
      <section aria-labelledby="style-h" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="style-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Trips planned around who is travelling
            </h2>
          </div>
          <div data-anim="stagger" className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {styles.map((s) => (
              <Link key={s.id} href={`/travel-style/${s.id}`} className="group relative block overflow-hidden rounded-2xl bg-[#24061A]">
                <img
                  src={STYLE_PHOTO[s.id] ?? sized(s.cardImage ?? s.heroImage, 700)}
                  alt=""
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover opacity-90 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,6,26,0)_35%,rgba(36,6,26,0.92)_100%)]" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <span className="block font-serif text-xl font-semibold leading-tight sm:text-2xl">{STYLE_LABEL[s.id].label}</span>
                  <span className="mt-1.5 hidden text-[15px] leading-snug text-white/80 sm:block">{STYLE_LABEL[s.id].text}</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[15px] text-[#5C4452]">
            Travelling as a bigger party? See our{' '}
            <Link href="/offers/group-tour-packages-from-delhi" className="font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]">
              group tours
            </Link>{' '}
            and{' '}
            <Link href="/india-tours-from-uk" className="font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]">
              India tours from the UK
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── Offers ── */}
      {offers.length > 0 && (
        <section aria-labelledby="offers-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="offers-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Current offers
            </h2>
            <Link href="/offers" className="whitespace-nowrap text-[15px] font-semibold text-[#A53A0C] hover:underline">
              All offers
            </Link>
          </div>
          <div data-anim="stagger" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o, i) => (
              <Link
                key={o.id}
                href={`/offers/${o.id}`}
                className={`group flex overflow-hidden rounded-2xl border border-[#EADBDF] bg-white transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(74,14,53,0.45)] ${i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:flex-col' : ''}`}
              >
                <span className={`block shrink-0 overflow-hidden ${i === 0 ? 'w-2/5 lg:w-full' : 'w-2/5'}`}>
                  <img
                    src={sized(o.image, 700)}
                    alt={o.imageAlt}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.07] ${i === 0 ? 'lg:aspect-[4/3]' : ''}`}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-center p-5 sm:p-6">
                  <span className="text-sm font-semibold text-[#A53A0C]">{o.name}</span>
                  <span className="mt-1 block font-serif text-2xl font-semibold leading-tight text-[#4A0E35]">{o.headline}</span>
                  <span className="mt-3 text-[15px] font-semibold text-[#24131E] underline decoration-[#E3D2D9] underline-offset-4 group-hover:decoration-[#24131E]">
                    See details
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── Taxi: the fleet, then real route data ── */}
      <section aria-labelledby="taxi-h" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="taxi-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
                Taxi service from Delhi
              </h2>
              <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-[#5C4452]">
                Outstation cabs with a driver, one way or return. Choose a sedan, a Toyota Innova Crysta or a 12 to 26
                seat Tempo Traveller for groups. Your quote lists everything included, such as tolls and parking.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                <Link href="/taxi" className="text-[#A53A0C] hover:underline">All taxi routes and cars</Link>
                <Link href="/tempo-traveller-on-rent-delhi" className="text-[#A53A0C] hover:underline">Tempo Traveller on rent</Link>
                <Link href="/offers/free-delhi-airport-pickup" className="text-[#A53A0C] hover:underline">Delhi airport pickup</Link>
              </div>
            </div>

            <table className="w-full text-left text-[15px]">
              <caption className="sr-only">Distance and drive time from Delhi by road</caption>
              <thead>
                <tr className="border-b border-[#E3D2D9] text-sm text-[#735467]">
                  <th scope="col" className="py-3 pr-4 font-medium">Route</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Distance</th>
                  <th scope="col" className="py-3 font-medium">Drive time</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((r) => (
                  <tr key={r.id} className="group border-b border-[#F0E4E9] transition-colors hover:bg-[#FAF7F5]">
                    <th scope="row" className="py-3.5 pr-4 font-semibold">
                      <Link href={`/taxi/${r.id}`} className="text-[#4A0E35] hover:text-[#A53A0C] hover:underline">
                        Delhi to {r.to}
                      </Link>
                    </th>
                    <td className="py-3.5 pr-4 text-[#5C4452]">{r.distanceKm.replace('≈ ', '')}</td>
                    <td className="py-3.5 text-[#5C4452]">{r.driveTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-16 font-serif text-2xl font-semibold text-[#4A0E35] md:text-3xl">Cars and Tempo Travellers</h3>
          <div className="mt-6">
            <FleetRow />
          </div>
        </div>
      </section>

      {/* ── How it works: a real sequence, so it is numbered ── */}
      <section aria-labelledby="how-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 id="how-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
          How booking works
        </h2>
        <div className="relative mt-10">
          <span data-anim="draw" aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-[2px] bg-[#4A0E35] md:block" />
          <ol data-anim="stagger" className="grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-[#4A0E35] pt-5 md:border-t-0 md:pt-7">
                <span className="font-serif text-6xl font-semibold leading-none text-[#F05A28]">{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#4A0E35]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[#5C4452]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Travel guides ── */}
      <section aria-labelledby="guides-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 id="guides-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
                Plan India like a local
              </h2>
              <p data-anim="fade" className="mt-4 text-lg leading-relaxed text-[#5C4452]">
                Free guides written by our planners: routes, timings, tickets and the questions first-time visitors ask.
              </p>
            </div>
            <a href="/blog" className="whitespace-nowrap text-[15px] font-semibold text-[#A53A0C] hover:underline">
              All travel guides
            </a>
          </div>
          <ul data-anim="stagger" className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <a href={`/blog/${g.slug}`} className="group block">
                  <span className="block overflow-hidden rounded-2xl">
                    <img src={g.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                  </span>
                  <span className="mt-4 block font-serif text-xl font-semibold leading-snug text-[#24131E] group-hover:text-[#A53A0C]">
                    {g.title}
                  </span>
                  <span className="mt-2 block text-[15px] font-semibold text-[#A53A0C]">Read the guide</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ: answer-first, mirrored in the FAQPage JSON-LD ── */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-[#FAF7F5]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Questions before you book
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Anything else? Ask on{' '}
              <a href={whatsappLink('Hi Rangrez Holidays, I have a question about a tour.')} className="font-semibold text-[#0F7A4D] hover:underline">
                WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {HOME_FAQ.map((f, i) => (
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

      {/* ── Closing request ── */}
      <section aria-labelledby="plan-h" className="relative isolate overflow-hidden bg-[#4A0E35]">
        <div data-anim="parallax" aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden opacity-25">
          <img src={img('1477587458883-47145ed94245', 1800)} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(74,14,53,0.97)_30%,rgba(74,14,53,0.75)_100%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Tell us your dates. We will plan the rest.
            </h2>
            <p data-anim="fade" className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              A day-by-day plan, the hotels, the car and the guides, sent to your WhatsApp. No payment is needed to get a
              plan, and nothing is booked until you say yes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                data-magnetic
                href={whatsappLink('Hi Rangrez Holidays, I would like a trip plan.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F7A4D] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#0C6440]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Chat on WhatsApp
              </a>
              <a
                data-magnetic
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-[#4A0E35]"
              >
                <Phone className="h-5 w-5" aria-hidden="true" /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <LeadForm source="Homepage closing form" title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
