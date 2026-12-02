import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { TOUR_PACKAGES } from '../data/toursData';
import { TAXI_ROUTES } from '../data/taxiRoutesData';
import { OFFERS } from '../data/offersData';
import { HOME_FAQ, HOME_TAXI_ROUTES, HOME_TOUR_GROUPS } from '../data/homeContent';

const img = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;
const tour = (id: string) => TOUR_PACKAGES.find((t) => t.id === id)!;
const thumb = (url: string) => url.replace(/w=\d+/, 'w=240');

const FEATURED = [
  {
    href: '/golden-triangle-tour-packages',
    title: 'Golden Triangle tour packages',
    text: 'Delhi, Agra and Jaipur in 3, 4, 5 or 6 days. The Taj Mahal at sunrise, Fatehpur Sikri and Amber Fort, with one driver for the whole loop.',
    image: img('1548013146-72479768bada', 1200),
    alt: 'The Taj Mahal framed by a carved gateway in Agra',
  },
  {
    href: '/tour/same-day-agra-taj-mahal',
    title: 'Same-day Taj Mahal tour from Delhi',
    text: 'Leave Delhi early, see the Taj Mahal and Agra Fort with a guide, and be back the same night. By car, or with the Gatimaan Express.',
    image: img('1585135497273-1a86b09fe70e', 1200),
    alt: 'The Taj Mahal seen from the gardens',
  },
];

const STEPS = [
  { title: 'Send your dates', text: 'Use the form, WhatsApp or a call. Tell us where you want to go, when, and who is travelling.' },
  { title: 'Get your plan and quote', text: 'A day-by-day plan with hotels, car and guides, usually the same day. Change anything you like.' },
  { title: 'Travel with your own driver', text: 'We meet you in Delhi or at the airport and stay on WhatsApp for the whole trip.' },
];

const STYLES = [
  { href: '/travel-style/family', label: 'Family tours' },
  { href: '/travel-style/honeymoon', label: 'Honeymoon packages' },
  { href: '/travel-style/solo', label: 'Solo trips' },
  { href: '/travel-style/corporate', label: 'Corporate trips' },
  { href: '/offers/group-tour-packages-from-delhi', label: 'Group tours' },
  { href: '/india-tours-from-uk', label: 'India tours from the UK' },
];

export function HomePage() {
  const offer = OFFERS.find((o) => o.id === 'new-year-tour-offer');
  const offerLive = offer?.expires ? Date.now() < Date.parse(`${offer.expires}T23:59:59+05:30`) : false;
  const routes = HOME_TAXI_ROUTES.map((id) => TAXI_ROUTES.find((r) => r.id === id)!).filter(Boolean);

  return (
    <div className="bg-[#FAF7F5]">
      {/* Hero: the headline and the enquiry form share the first screen. */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src={img('1564507592333-c60657eea523', 2000)}
          alt="The Taj Mahal and its reflecting pool in Agra"
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.94)_0%,rgba(74,14,53,0.82)_42%,rgba(74,14,53,0.25)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="text-white">
            <h1 className="font-serif text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
              <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>Private tour</span>
              <span className="rh-line block" style={{ '--i': 1 } as React.CSSProperties}>packages from Delhi,</span>
              <span className="rh-line block" style={{ '--i': 2 } as React.CSSProperties}>with your own driver</span>
            </h1>
            <p className="rh-line mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--i': 3 } as React.CSSProperties}>
              The Golden Triangle, the Taj Mahal in a day, Rajasthan, Char Dham and the Himalayas. One car and driver for
              the whole trip, hotels you approve, and a plan built around your dates.
            </p>
            <ul className="rh-line mt-7 grid max-w-xl gap-x-8 gap-y-2 text-[15px] text-white/90 sm:grid-cols-2" style={{ '--i': 4 } as React.CSSProperties}>
              {['Private car and driver, never shared', 'Licensed guides at the main sights', 'Delhi airport pickup on request', 'Plan and quote on WhatsApp'].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFA000]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <LeadForm source="Homepage hero form" className="rh-card" />
        </div>
      </section>

      {offer && offerLive && (
        <Link
          href={`/offers/${offer.id}`}
          className="group block bg-[#FFA000] text-[#24061A] transition-colors hover:bg-[#FFB124]"
        >
          <span className="mx-auto flex max-w-7xl flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3.5 sm:px-6 lg:px-8">
            <strong className="font-serif text-xl font-semibold">New Year offer: 25% off every tour and taxi</strong>
            <span className="text-[15px]">Book by 31 December 2026, travel 20 December to 15 January.</span>
            <span className="text-[15px] font-semibold underline underline-offset-4 group-hover:no-underline">See the offer</span>
          </span>
        </Link>
      )}

      {/* Tours, grouped the way people search for them */}
      <section aria-labelledby="tours-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="tours-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Tour packages from Delhi
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
            Every tour starts in Delhi and is private. Open one to see the day-by-day plan, then send us your dates.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {FEATURED.map((f) => (
            <Link key={f.href} href={f.href} className="group relative block overflow-hidden rounded-2xl bg-[#24061A]">
              <img
                src={f.image}
                alt={f.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(36,6,26,0.92)_100%)]" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <span className="block font-serif text-2xl font-semibold leading-tight sm:text-3xl">{f.title}</span>
                <span className="mt-2 block max-w-md text-[15px] leading-relaxed text-white/85">{f.text}</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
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
                      <Link
                        href={`/tour/${id}`}
                        className="-mx-3 flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white"
                      >
                        <img src={thumb(t.heroImage)} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded-lg object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold leading-snug text-[#24131E]">{label}</span>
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

        <p className="mt-12 text-[15px] text-[#5C4452]">
          Planning for a particular group?{' '}
          {STYLES.map((s, i) => (
            <span key={s.href}>
              {i > 0 && (i === STYLES.length - 1 ? ' and ' : ', ')}
              <Link href={s.href} className="font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]">
                {s.label}
              </Link>
            </span>
          ))}
          .
        </p>
      </section>

      {/* Taxi: real route data, a table people can scan */}
      <section aria-labelledby="taxi-h" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="taxi-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Taxi service from Delhi
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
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
                <tr key={r.id} className="border-b border-[#F0E4E9]">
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
      </section>

      {/* How it works: a real sequence, so it is numbered */}
      <section aria-labelledby="how-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 id="how-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
          How booking works
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-[#4A0E35] pt-5">
              <span className="font-serif text-5xl font-semibold leading-none text-[#F05A28]">{i + 1}</span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#4A0E35]">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-[#5C4452]">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ: answer-first, mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="faq-h" className="font-serif text-4xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Questions before you book
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#5C4452]">
              Anything else? Ask on{' '}
              <a href="https://wa.me/918527221039" className="font-semibold text-[#0F7A4D] hover:underline">WhatsApp</a>.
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

      {/* Closing request: the same form, on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Tell us your dates. We will plan the rest.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              A day-by-day plan, the hotels, the car and the guides, sent to your WhatsApp. No payment is needed to get a
              plan, and nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source="Homepage closing form" title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
