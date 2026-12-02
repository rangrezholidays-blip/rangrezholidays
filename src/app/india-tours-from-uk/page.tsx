import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Clock, Plane, ShieldCheck, Car, MessageCircle } from 'lucide-react';
import { EnquiryCtas } from '@/components/EnquiryCtas';
import { SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const PATH = '/india-tours-from-uk';
const TITLE = 'India Tours from the UK 2027 | Private Tours | Rangrez';
const DESCRIPTION =
  'Private India tours for UK travellers: Golden Triangle, Rajasthan, Taj Mahal and Himalayas from Delhi. Airport pickup, own drivers, UK-friendly planning. Enquire now.';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogLocale: 'en_GB',
  image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop',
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

const WHEN = [
  ['October half-term', 'Excellent', 'Monsoon is over, Rajasthan and Agra are warm and green, Diwali sometimes falls in this period.'],
  ['Christmas & New Year', 'Excellent (busy)', 'Sunny 20°C days in Rajasthan. Book early: hotels fill up. 1 January 2027 is a Friday, when the Taj Mahal is closed.'],
  ['February half-term', 'Excellent', 'Clear skies, fewer crowds than December, ideal Taj Mahal light.'],
  ['Easter holidays', 'Good', 'Warming up in the plains; Himalayan hill stations start their season.'],
  ['Summer holidays (Jul–Aug)', 'Hills only', 'Monsoon in the plains. Better for Spiti and the Valley of Flowers; avoid Rajasthan heat and rain.'],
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
      <section className="bg-gradient-to-br from-[#24061A] to-[#4A0E35] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:underline">Home</Link> / <span>India Tours from the UK</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs font-bold text-[#FFA000] mb-4">
            <Plane className="w-4 h-4" /> For travellers from the United Kingdom
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
            Private India Tours from the UK
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 leading-relaxed">
            Fly into Delhi and we take care of the rest: airport pickup, your own car and driver, hand-picked hotels and
            licensed guides for the Taj Mahal, the Golden Triangle, Rajasthan and the Himalayas. Planned around UK
            school holidays and your dates, with a personal quote on WhatsApp.
          </p>
          <EnquiryCtas topic="India tour from the UK" className="mt-6" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <section className="bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Planning India from the UK: the short answer</h2>
          <p className="mt-3 text-[#5C4452] leading-relaxed">
            Most UK travellers fly direct from London to Delhi (about 8–9 hours), apply for the Indian e-Visa online
            before they go, and travel between <strong>October and March</strong>, when North India is dry and sunny. A
            first trip is usually the <Link href="/tour/golden-triangle-classic" className="font-bold text-[#F05A28] hover:underline">Golden Triangle</Link>{' '}
            (Delhi, Agra, Jaipur) in about a week, or the Golden Triangle plus Rajasthan or Rishikesh in{' '}
            <Link href="/blog/india-itinerary-2-weeks" className="font-bold text-[#F05A28] hover:underline">two weeks</Link>.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Plane, title: 'Flight', text: 'London–Delhi direct, about 8–9 hours' },
              { icon: Clock, title: 'Time difference', text: '+5h30 (GMT) / +4h30 (BST)' },
              { icon: ShieldCheck, title: 'Visa', text: 'Indian e-Visa for British passports' },
              { icon: Car, title: 'Getting around', text: 'Private car with your own driver' },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl bg-[#FFF5EE] p-4">
                <f.icon className="w-5 h-5 text-[#F05A28]" />
                <p className="mt-2 font-bold text-[#4A0E35]">{f.title}</p>
                <p className="text-sm text-[#5C4452]">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35] mb-4">Popular tours with UK travellers</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TOURS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="bg-white rounded-3xl border border-[#EADBDF] p-6 hover:shadow-md transition-shadow flex flex-col"
              >
                <span className="text-xs font-bold text-[#735467]">{t.days}</span>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#4A0E35]">{t.name}</h3>
                <p className="mt-2 text-sm text-[#5C4452] leading-relaxed">{t.text}</p>
                <span className="mt-auto pt-4 text-sm font-bold text-[#F05A28]">See itinerary →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">When to go: India around UK holidays</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#EADBDF] text-[#4A0E35]">
                  <th scope="col" className="py-2 pr-4">UK holiday</th>
                  <th scope="col" className="py-2 pr-4">North India</th>
                  <th scope="col" className="py-2">Why</th>
                </tr>
              </thead>
              <tbody>
                {WHEN.map(([h, r, w]) => (
                  <tr key={h} className="border-b border-[#F0E6EC] text-[#5C4452] align-top">
                    <td className="py-2 pr-4 font-bold">{h}</td>
                    <td className="py-2 pr-4">{r}</td>
                    <td className="py-2">{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-[#5C4452]">
            More detail in our <Link href="/blog/best-time-to-visit-india" className="font-bold text-[#F05A28] hover:underline">best time to visit India 2027</Link> guide.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35]">Why book a private tour with a Delhi-based team</h2>
          <ul className="mt-4 grid md:grid-cols-2 gap-3">
            {[
              'Free Delhi airport pickup with any multi-day tour, with a name board at arrivals',
              'Our own cars and drivers, so the same driver stays with you for the whole trip',
              'Hotel tie-ups across Delhi, Agra, Rajasthan, Uttarakhand and Himachal',
              'Government-licensed English-speaking guides at the Taj Mahal and major forts',
              'Plans built around your dates, pace and hotel standard, not a fixed group departure',
              'Quick replies on WhatsApp, timed to suit UK mornings and evenings',
            ].map((t) => (
              <li key={t} className="flex gap-2 text-[#5C4452]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[#5C4452]">
            See all <Link href="/offers" className="font-bold text-[#F05A28] hover:underline">current offers</Link>, including
            early-bird savings, group and family deals and honeymoon add-ons.
          </p>
          <EnquiryCtas topic="India tour from the UK" variant="light" className="mt-6" />
        </section>

        <section className="bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35] mb-4">Questions from UK travellers</h2>
          <div className="divide-y divide-[#F0E6EC]">
            {FAQS.map((f) => (
              <details key={f.q} className="py-3">
                <summary className="cursor-pointer font-bold text-[#4A0E35]">{f.q}</summary>
                <p className="mt-2 text-[#5C4452] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-[#4A0E35] mb-3 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-[#F05A28]" /> Guides for planning your trip
          </h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {GUIDES.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-[#F05A28] font-bold hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
