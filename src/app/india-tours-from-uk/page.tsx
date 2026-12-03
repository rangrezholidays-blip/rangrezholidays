import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';
import { TOUR_PACKAGES } from '@/data/toursData';
import { SITE_URL, PAGE_KEYWORDS } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const PATH = '/india-tours-from-uk';
const TITLE = 'India Tours from the UK 2027 | Private Tours | Rangrez';
const DESCRIPTION =
  'Private India tours for UK travellers: Golden Triangle, Rajasthan, Taj Mahal and Himalayas from Delhi. Airport pickup, own drivers, UK-friendly planning. Enquire now.';
const HERO_IMAGE = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogLocale: 'en_GB',
  image: HERO_IMAGE,
  keywords: PAGE_KEYWORDS.ukLanding,
});

const TOURS = [
  {
    href: '/tour/golden-triangle-classic',
    name: 'Golden Triangle Tour',
    days: '6 days',
    text: 'Delhi, the Taj Mahal in Agra and Jaipur. The classic first trip to India and the easiest to fit into a week off.',
  },
  {
    href: '/tour/rajasthan-royal-heritage',
    name: 'Rajasthan Tour',
    days: '10 days',
    text: 'Forts, palaces and the Thar desert: Jaipur, Jodhpur, Jaisalmer and Udaipur, with a night in a desert camp.',
  },
  {
    href: '/tour/same-day-agra-taj-mahal',
    name: 'Same Day Taj Mahal Tour',
    days: '1 day',
    text: 'Already in Delhi for work or a wedding? See the Taj Mahal and Agra Fort in one day by car or the Gatimaan Express.',
  },
  {
    href: '/tour/haridwar-rishikesh-spiritual',
    name: 'Rishikesh & Haridwar',
    days: '3 days',
    text: 'Yoga, the Ganga Aarti and the Himalayan foothills. Add it to a Golden Triangle trip for a two-week holiday.',
  },
  {
    href: '/tour/himachal-shimla-manali-delight',
    name: 'Shimla & Manali',
    days: '7 days',
    text: 'Mountain roads, apple orchards and snow from December to February. Cool relief in the Indian summer.',
  },
  {
    href: '/tour/udaipur-lake-city',
    name: 'Udaipur Lake City',
    days: '4 days',
    text: 'Lake palaces and sunset boat rides. A favourite with UK honeymooners and couples.',
  },
];

const QUICK_FACTS = [
  { title: 'Flight', text: 'London–Delhi direct, about 8–9 hours' },
  { title: 'Time difference', text: '+5h30 (GMT) / +4h30 (BST)' },
  { title: 'Visa', text: 'Indian e-Visa for British passports' },
  { title: 'Getting around', text: 'Private car with your own driver' },
];

const WHEN = [
  ['October half-term', 'Excellent', 'Monsoon is over, Rajasthan and Agra are warm and green, Diwali sometimes falls in this period.'],
  ['Christmas & New Year', 'Excellent (busy)', 'Sunny 20°C days in Rajasthan. Book early: hotels fill up. 1 January 2027 is a Friday, when the Taj Mahal is closed.'],
  ['February half-term', 'Excellent', 'Clear skies, fewer crowds than December, ideal Taj Mahal light.'],
  ['Easter holidays', 'Good', 'Warming up in the plains; Himalayan hill stations start their season.'],
  ['Summer holidays (Jul–Aug)', 'Hills only', 'Monsoon in the plains. Better for Spiti and the Valley of Flowers; avoid Rajasthan heat and rain.'],
];

const WHY = [
  'Free Delhi airport pickup with any multi-day tour, with a name board at arrivals',
  'Our own cars and drivers, so the same driver stays with you for the whole trip',
  'Hotel tie-ups across Delhi, Agra, Rajasthan, Uttarakhand and Himachal',
  'Government-licensed English-speaking guides at the Taj Mahal and major forts',
  'Plans built around your dates, pace and hotel standard, not a fixed group departure',
  'Quick replies on WhatsApp, timed to suit UK mornings and evenings',
];

const FAQS = [
  {
    q: 'How long is the flight from the UK to India?',
    a: 'A direct flight from London Heathrow to Delhi takes about 8 to 9 hours. Several airlines fly direct; from other UK airports you usually connect in London, Europe or the Gulf.',
  },
  {
    q: 'Do UK citizens need a visa for India?',
    a: 'Yes. British passport holders can apply for the Indian e-Visa online before travelling. Apply only on the official Indian government e-Visa website and allow time for approval.',
  },
  {
    q: 'What is the time difference between the UK and India?',
    a: 'India is 5 hours 30 minutes ahead of the UK in winter (GMT) and 4 hours 30 minutes ahead during British Summer Time. We reply on WhatsApp from early morning UK time.',
  },
  {
    q: 'Is India safe for UK tourists?',
    a: 'Millions of British travellers visit India every year. Travelling with a private car and driver, licensed guides and vetted hotels removes most of the stress. Check the UK government (FCDO) travel advice for India before you book.',
  },
  {
    q: 'How do I get a price for my tour?',
    a: 'Every tour is private and built around your dates, hotel standard and group size, so we send a personal quote rather than a fixed price. Send your dates on WhatsApp or the enquiry form and we usually reply the same day.',
  },
  {
    q: 'Can you arrange airport pickup in Delhi?',
    a: 'Yes. Your driver meets you at arrivals in Delhi with a name board. Airport pickup is free with any multi-day tour (see our offers page).',
  },
];

const GUIDES = [
  ['/blog/best-time-to-visit-india', 'Best time to visit India in 2027'],
  ['/blog/india-itinerary-2-weeks', '2-week India itinerary'],
  ['/blog/golden-triangle-tour-itinerary', 'Golden Triangle itineraries'],
  ['/blog/same-day-agra-taj-mahal-tour-from-delhi', 'Same day Agra tour from Delhi'],
  ['/blog/taj-mahal-tickets-timings', 'Taj Mahal visiting guide 2027'],
  ['/blog/is-india-safe-for-tourists', 'Is India safe for tourists?'],
  ['/blog/best-places-to-visit-in-india-in-january', 'Best places to visit in India in January'],
  ['/blog/private-car-with-driver-india', 'Private car with driver in India'],
];

const SOURCE = 'UK landing page';
const line = (i: number) => ({ '--i': i }) as React.CSSProperties;
const textLink = 'font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]';
const tourImage = (href: string) => TOUR_PACKAGES.find((t) => `/tour/${t.id}` === href)?.heroImage.replace(/w=\d+/, 'w=240');

export default function Page() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'India Tours from the UK', item: `${SITE_URL}${PATH}` },
        ],
      },
      {
        '@type': 'WebPage',
        name: 'India Tours from the UK',
        url: `${SITE_URL}${PATH}`,
        description: DESCRIPTION,
        inLanguage: 'en-GB',
        audience: { '@type': 'Audience', geographicArea: { '@type': 'Country', name: 'United Kingdom' } },
      },
      {
        '@type': 'ItemList',
        name: 'Private India tours for UK travellers',
        itemListElement: TOURS.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.name,
          url: `${SITE_URL}${t.href}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Hero: the headline and the enquiry form share the first screen */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src={HERO_IMAGE.replace('w=1600', 'w=2000')}
          alt="The Taj Mahal and its reflecting pool in Agra"
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.94)_0%,rgba(74,14,53,0.84)_45%,rgba(74,14,53,0.3)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20">
          <div className="min-w-0 text-white">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70">
              <Link href="/" className="hover:text-white hover:underline">Home</Link> / <span>India Tours from the UK</span>
            </nav>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={line(0)}>Private India Tours</span>{' '}
              <span className="rh-line block" style={line(1)}>from the UK</span>
            </h1>
            <p className="rh-line mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={line(2)}>
              Fly into Delhi and we take care of the rest: airport pickup, your own car and driver, hand-picked hotels and
              licensed guides for the Taj Mahal, the Golden Triangle, Rajasthan and the Himalayas. Planned around UK
              school holidays and your dates, with a personal quote on WhatsApp.
            </p>
            <dl className="rh-line mt-7 grid max-w-xl gap-x-8 gap-y-4 sm:grid-cols-2" style={line(3)}>
              {QUICK_FACTS.map((f) => (
                <div key={f.title} className="border-t border-white/20 pt-3">
                  <dt className="text-sm text-white/65">{f.title}</dt>
                  <dd className="mt-0.5 font-semibold text-white">{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <LeadForm
            source={SOURCE}
            note="Tell us your UK holiday dates. We send a day-by-day plan and quote on WhatsApp, usually the same day."
            className="rh-card"
          />
        </div>
      </section>

      {/* The short answer, written to be quoted */}
      <section aria-labelledby="short-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 id="short-h" className="max-w-3xl font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
          Planning India from the UK: the short answer
        </h2>
        <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-[#5C4452]">
          Most UK travellers fly direct from London to Delhi (about 8–9 hours), apply for the Indian e-Visa online
          before they go, and travel between <strong className="font-semibold text-[#24131E]">October and March</strong>, when North
          India is dry and sunny. A first trip is usually the{' '}
          <Link href="/tour/golden-triangle-classic" className={textLink}>Golden Triangle</Link> (Delhi, Agra, Jaipur) in
          about a week, or the Golden Triangle plus Rajasthan or Rishikesh in{' '}
          <Link href="/blog/india-itinerary-2-weeks" className={textLink}>two weeks</Link>.
        </p>
      </section>

      {/* Tours, as rows with a thumbnail */}
      <section aria-labelledby="tours-h" className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <h2 id="tours-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Popular tours with UK travellers
          </h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {TOURS.map((t) => {
              const thumb = tourImage(t.href);
              return (
                <li key={t.href} className="border-b border-[#EADBDF]">
                  <Link href={t.href} className="group -mx-3 flex items-start gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-[#FAF7F5]">
                    {thumb && <img src={thumb} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-lg object-cover" />}
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="font-serif text-xl font-semibold text-[#4A0E35] group-hover:text-[#A53A0C]">{t.name}</span>
                        <span className="whitespace-nowrap text-sm text-[#735467]">{t.days}</span>
                      </span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-[#5C4452]">{t.text}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* When to go */}
      <section aria-labelledby="when-h" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 id="when-h" className="max-w-3xl font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
          When to go: India around UK holidays
        </h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <caption className="sr-only">North India conditions during UK school holidays</caption>
            <thead>
              <tr className="border-b border-[#E3D2D9] text-sm text-[#735467]">
                <th scope="col" className="py-3 pr-4 font-medium">UK holiday</th>
                <th scope="col" className="py-3 pr-4 font-medium">North India</th>
                <th scope="col" className="py-3 font-medium">Why</th>
              </tr>
            </thead>
            <tbody>
              {WHEN.map(([h, r, w]) => (
                <tr key={h} className="border-b border-[#F0E4E9] align-top text-[#5C4452]">
                  <th scope="row" className="py-3.5 pr-4 font-semibold text-[#4A0E35]">{h}</th>
                  <td className="whitespace-nowrap py-3.5 pr-4">{r}</td>
                  <td className="max-w-[60ch] py-3.5 leading-relaxed">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[15px] text-[#5C4452]">
          More detail in our <Link href="/blog/best-time-to-visit-india" className={textLink}>best time to visit India 2027</Link> guide.
        </p>
      </section>

      {/* Why us */}
      <section aria-labelledby="why-h" className="border-y border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-8">
          <div>
            <h2 id="why-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
              Why book a private tour with a Delhi-based team
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#5C4452]">
              See all <Link href="/offers" className={textLink}>current offers</Link>, including early-bird savings, group
              and family deals and honeymoon add-ons.
            </p>
          </div>
          <ul className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {WHY.map((t) => (
              <li key={t} className="flex items-start gap-3 py-4 leading-relaxed text-[#5C4452]">
                <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#A53A0C]" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ, mirrored in the FAQPage JSON-LD */}
      <section aria-labelledby="faq-h" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
        <div>
          <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Questions from UK travellers
          </h2>
          <h2 className="mt-10 font-serif text-2xl font-semibold text-[#4A0E35]">Guides for planning your trip</h2>
          <ul className="mt-3 space-y-2 text-[15px]">
            {GUIDES.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={textLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
          {FAQS.map((f, i) => (
            <details key={f.q} className="rh-faq group" open={i === 0}>
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-serif text-xl font-semibold text-[#4A0E35]">
                {f.q}
                <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
              </summary>
              <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing request on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Send your UK holiday dates. We will plan the rest.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              A day-by-day plan, the hotels, the car and the guides, sent to your WhatsApp. No payment is needed to get a
              plan, and nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source={SOURCE} title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
