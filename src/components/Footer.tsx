'use client';

import Link from 'next/link';
import logo from '../assets/white-logo.png';
import { TAXI_ROUTES } from '../data/taxiRoutesData';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';

// Hand-picked guides linked from every page (strongest internal-link signal on the site).
const FOOTER_GUIDES: [string, string][] = [
  ['best-time-to-visit-india', 'Best Time to Visit India 2027'],
  ['best-places-to-visit-in-india-in-january', 'India in January'],
  ['india-itinerary-2-weeks', '2-Week India Itinerary'],
  ['golden-triangle-tour-itinerary', 'Golden Triangle Itinerary'],
  ['same-day-agra-taj-mahal-tour-from-delhi', 'Same Day Agra Tour from Delhi'],
  ['taj-mahal-tickets-timings', 'Taj Mahal Visiting Guide 2027'],
  ['north-india-itinerary', 'North India Itinerary'],
  ['private-car-with-driver-india', 'Hire a Car with Driver in India'],
  ['delhi-me-ghumne-ki-jagah', 'Delhi me Ghumne ki Jagah'],
  ['jaipur-me-ghumne-ki-jagah', 'Jaipur me Ghumne ki Jagah'],
  ['char-dham-yatra-registration-2027', 'Char Dham Yatra Registration 2027'],
  ['best-time-to-visit-kedarnath', 'Best Time to Visit Kedarnath'],
  ['manali-me-ghumne-ki-jagah', 'Manali me Ghumne ki Jagah'],
];

const TOURS: [string, string][] = [
  ['/golden-triangle-tour-packages', 'Golden Triangle tour packages'],
  ['/tour/same-day-agra-taj-mahal', 'Same-day Taj Mahal tour'],
  ['/tour/rajasthan-royal-heritage', 'Rajasthan tour package'],
  ['/tour/char-dham-yatra-sacred', 'Char Dham Yatra package'],
  ['/tour/kedarnath-badrinath-do-dham', 'Do Dham Yatra'],
  ['/tour/haridwar-rishikesh-spiritual', 'Haridwar Rishikesh tour'],
  ['/tour/himachal-shimla-manali-delight', 'Shimla Manali tour package'],
  ['/tour/manali-honeymoon', 'Manali honeymoon package'],
  ['/tours', 'All tour packages'],
];

const PLAN: [string, string][] = [
  ['/offers', 'Offers'],
  ['/travel-style/family', 'Family tours'],
  ['/travel-style/honeymoon', 'Honeymoon packages'],
  ['/offers/group-tour-packages-from-delhi', 'Group tours from Delhi'],
  ['/travel-style/solo', 'Solo trips'],
  ['/travel-style/corporate', 'Corporate trips'],
  ['/india-tours-from-uk', 'India tours from the UK'],
  ['/destinations', 'Destinations'],
  ['/contact', 'Contact us'],
];

interface FooterProps {
  onOpenBooking: () => void;
}

const col = 'text-[15px] leading-snug text-white/75 hover:text-white';

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="bg-[#24061A] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <Link href="/" aria-label="Rangrez Holidays home">
              <img src={logo.src} alt="Rangrez Holidays" width={140} height={62} className="h-14 w-auto" loading="lazy" />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-white/75">
              Private tours and taxis from Delhi: the Golden Triangle, Rajasthan, Char Dham and the Himalayas, with your
              own car and driver.
            </p>
            <address className="mt-6 space-y-1.5 text-[15px] not-italic text-white/75">
              <p>Connaught Place and Aerocity, New Delhi</p>
              <p>
                <a href={PHONE_TEL} className="font-semibold text-white hover:text-[#FFA000]">{PHONE_DISPLAY}</a>{' '}
                <span className="text-white/60">(calls and WhatsApp, 24 hours)</span>
              </p>
              <p>
                <a href="mailto:contact@rangrezholidays.com" className="hover:text-white">contact@rangrezholidays.com</a>
              </p>
            </address>
            <a
              href={whatsappLink('Namaste Rangrez Holidays, I want to plan a trip.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-lg bg-[#F05A28] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#D9481A]"
            >
              Plan my trip on WhatsApp
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <nav aria-label="Tour packages">
              <h2 className="font-serif text-lg font-semibold text-[#FFA000]">Tour packages</h2>
              <ul className="mt-4 space-y-2.5">
                {TOURS.map(([href, label]) => (
                  <li key={href}><Link href={href} className={col}>{label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Taxi from Delhi">
              <h2 className="font-serif text-lg font-semibold text-[#FFA000]">Taxi from Delhi</h2>
              <ul className="mt-4 space-y-2.5">
                {TAXI_ROUTES.slice(0, 8).map((r) => (
                  <li key={r.id}><Link href={`/taxi/${r.id}`} className={col}>Delhi to {r.to} taxi</Link></li>
                ))}
                <li><Link href="/tempo-traveller-on-rent-delhi" className={col}>Tempo Traveller on rent</Link></li>
                <li><Link href="/taxi" className={col}>All taxi routes</Link></li>
              </ul>
            </nav>
            <nav aria-label="Plan your trip">
              <h2 className="font-serif text-lg font-semibold text-[#FFA000]">Plan your trip</h2>
              <ul className="mt-4 space-y-2.5">
                {PLAN.map(([href, label]) => (
                  <li key={href}><Link href={href} className={col}>{label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Travel guides">
              <h2 className="font-serif text-lg font-semibold text-[#FFA000]">Travel guides</h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_GUIDES.map(([slug, label]) => (
                  <li key={slug}><a href={`/blog/${slug}`} className={col}>{label}</a></li>
                ))}
                <li><a href="/blog" className={col}>All guides</a></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rangrez Holidays, New Delhi</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Also in:</span>
            <a href="/de" lang="de" className="hover:text-white">Deutsch</a>
            <a href="/fr" lang="fr" className="hover:text-white">Français</a>
            <a href="/es" lang="es" className="hover:text-white">Español</a>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
