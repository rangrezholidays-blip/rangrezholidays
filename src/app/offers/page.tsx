import type { Metadata } from 'next';
import Link from 'next/link';
import { Gift, Heart, Plane, Users, CalendarClock, CheckCircle2 } from 'lucide-react';
import { EnquiryCtas } from '@/components/EnquiryCtas';
import { SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

const TITLE = 'India Tour Offers & Deals from Delhi | Rangrez Holidays';
const DESCRIPTION =
  'Current offers on private India tours from Delhi: free airport pickup, early-bird savings, group and family deals, and free honeymoon add-ons. Enquire now.';

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/offers' });

const OFFERS = [
  {
    id: 'airport-pickup',
    icon: Plane,
    title: 'Free Delhi Airport Pickup',
    who: 'With any multi-day tour package',
    text: 'Book any tour of two days or more and your arrival transfer from Delhi IGI Airport (any terminal) is on us. Your driver meets you at arrivals with a name board and takes you to your hotel in a private AC car.',
    good: ['International arrivals at any hour', 'Meet and greet at arrivals', 'Private AC car to your Delhi hotel'],
    links: [
      { href: '/tour/golden-triangle-classic', label: 'Golden Triangle Tour' },
      { href: '/tour/rajasthan-royal-heritage', label: 'Rajasthan Tour from Delhi' },
    ],
  },
  {
    id: 'early-bird',
    icon: CalendarClock,
    title: 'Early-Bird Saving',
    who: 'For trips booked well in advance',
    text: 'Plan early and save. Book your Char Dham Yatra, Rajasthan tour or Golden Triangle trip well ahead of your dates and we add an early-bird saving to your quote — while the best hotels and helicopter slots are still available.',
    good: ['Char Dham and Do Dham Yatra', 'Rajasthan in peak season (Oct–Mar)', 'Golden Triangle tours'],
    links: [
      { href: '/tour/char-dham-yatra-sacred', label: 'Char Dham Yatra Package' },
      { href: '/tour/kedarnath-badrinath-do-dham', label: 'Do Dham Yatra Package' },
    ],
  },
  {
    id: 'group-family',
    icon: Users,
    title: 'Group & Family Deal',
    who: 'For families and groups travelling together',
    text: 'Travelling with family, friends or colleagues? Groups get special group rates on tours and vehicles, with one Tempo Traveller or Urbania for everyone so nobody is split across cars.',
    good: ['Families and multi-generation trips', 'Friends, weddings and office groups', '12, 17 and 26-seat Tempo Travellers'],
    links: [
      { href: '/tempo-traveller-on-rent-delhi', label: 'Tempo Traveller on Rent' },
      { href: '/travel-style/family', label: 'Family Holidays' },
    ],
  },
  {
    id: 'honeymoon',
    icon: Heart,
    title: 'Free Honeymoon Add-Ons',
    who: 'With honeymoon packages',
    text: 'Book a honeymoon package and we add a complimentary romantic touch: room decoration on arrival or a candlelight dinner, arranged with your hotel.',
    good: ['Manali honeymoon', 'Udaipur — the city of lakes', 'Shimla and Manali hill trips'],
    links: [
      { href: '/tour/manali-honeymoon', label: 'Manali Honeymoon Package' },
      { href: '/tour/udaipur-lake-city', label: 'Udaipur Tour Package' },
    ],
  },
];

const FAQS = [
  {
    q: 'How do I claim an offer?',
    a: 'Mention the offer when you enquire — on WhatsApp, by phone or in the enquiry form. We confirm it in writing on your quote.',
  },
  {
    q: 'Can I combine two offers?',
    a: 'Often, yes. For example, a family booking a multi-day tour can get both the group deal and free airport pickup. Ask us and we will tell you what applies to your trip.',
  },
  {
    q: 'Do the offers apply to taxi-only bookings?',
    a: 'The airport pickup and honeymoon add-ons come with tour packages. Group rates also apply to Tempo Traveller and multi-car taxi bookings.',
  },
  {
    q: 'Why don’t you show prices?',
    a: 'Every trip is private and planned around your dates, hotel category, vehicle and group size, so we send a personal quote — usually the same day on WhatsApp.',
  },
];

export default function Page() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: `${SITE_URL}/offers` },
        ],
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
            <Link href="/" className="hover:underline">Home</Link> / <span>Offers</span>
          </nav>
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs font-bold text-[#FFA000] mb-4">
            <Gift className="w-4 h-4" /> Current offers
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold max-w-3xl leading-tight">India Tour Offers &amp; Deals</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90 leading-relaxed">
            Extra value on private tours from Delhi: free airport pickup, early-bird savings, group and family deals,
            and free honeymoon add-ons. Tell us your dates and the offer you want — we include it in your free quote.
          </p>
          <EnquiryCtas topic="Tour offer" className="mt-6" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid md:grid-cols-2 gap-6">
          {OFFERS.map((o) => (
            <section key={o.id} id={o.id} className="bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8 shadow-xs flex flex-col">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-[#FFF5EE] flex items-center justify-center">
                  <o.icon className="w-5 h-5 text-[#F05A28]" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#4A0E35]">{o.title}</h2>
                  <p className="text-xs font-bold text-[#735467]">{o.who}</p>
                </div>
              </div>
              <p className="mt-4 text-[#5C4452] leading-relaxed">{o.text}</p>
              <ul className="mt-4 space-y-1.5">
                {o.good.map((g) => (
                  <li key={g} className="flex gap-2 text-sm text-[#5C4452]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> {g}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                {o.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ' · '}
                    <Link href={l.href} className="font-bold text-[#F05A28] hover:underline">{l.label}</Link>
                  </span>
                ))}
              </p>
              <EnquiryCtas topic={`Offer: ${o.title}`} variant="light" className="mt-auto pt-6" />
            </section>
          ))}
        </div>

        <section className="bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#4A0E35] mb-4">Offer questions</h2>
          <div className="divide-y divide-[#F0E6EC]">
            {FAQS.map((f) => (
              <details key={f.q} className="py-3">
                <summary className="cursor-pointer font-bold text-[#4A0E35]">{f.q}</summary>
                <p className="mt-2 text-[#5C4452] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="text-xs text-[#735467]">
          Offers are subject to availability, apply to new bookings, and are confirmed in writing on your quote. They
          may change or end without notice.
        </p>
      </div>
    </div>
  );
}
