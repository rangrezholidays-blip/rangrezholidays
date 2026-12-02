'use client';

import React from "react";
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ArrowUp,
  Compass,
} from "lucide-react";
import logo from "../assets/white-logo.png";
import { TAXI_ROUTES } from "../data/taxiRoutesData";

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

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const destinations = [
    { id: "delhi", name: "Delhi Imperial Heritage" },
    { id: "agra", name: "Agra & Taj Mahal Wonder" },
    { id: "rajasthan", name: "Rajasthan Royal Forts & Dunes" },
    { id: "uttarakhand", name: "Uttarakhand Devbhoomi & Char Dham" },
    { id: "himachal", name: "Himachal Pine Valleys & Snow Peaks" },
  ];

  return (
    <footer className="bg-[#24061A] text-white pt-16 pb-12 border-t border-[#4A0E35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" onClick={scrollToTop} className="inline-block">
              <img src={logo.src} alt="Rangrez Holidays" className="h-16 w-auto" />
            </Link>
            <p className="text-xs text-white/75 leading-relaxed max-w-sm">
              Rangrez Holidays is India’s premier luxury experiential tour
              operator and chauffeur taxi fleet provider. Specializing in
              bespoke private departures across the Golden Triangle, Rajasthan,
              Himachal Pradesh, and sacred Char Dham pilgrimage circuits.
            </p>

            <div className="pt-2 flex flex-col space-y-2 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFA000] shrink-0" />
                <span>
                  Connaught Place & Aerocity, New Delhi • M.I. Road, Jaipur •
                  Fatehabad Road, Agra
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FFA000] shrink-0" />
                <a
                  href="tel:+918527221039"
                  className="hover:text-[#FFA000] transition-colors"
                >
                  +91 85272 21039 (24x7 Helpline & WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FFA000] shrink-0" />
                <span>contact@rangrezholidays.com</span>
              </div>
            </div>
          </div>

          {/* Destinations Column */}
          <div>
            <h4 className="font-serif text-sm font-bold text-[#FFA000] tracking-wider uppercase mb-3 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Destinations</span>
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              {destinations.map((dest) => (
                <li key={dest.id}>
                  <Link
                    href={`/destination/${dest.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/destinations"
                  className="text-[#FFA000] font-bold hover:underline"
                >
                  View All Destinations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Curated Tour Packages Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-[#FFA000] tracking-wider uppercase mb-3">
              Tour Packages
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link
                  href="/tour/golden-triangle-classic"
                  className="hover:text-white transition-colors"
                >
                  The Royal Golden Triangle (6D)
                </Link>
              </li>
              <li>
                <Link
                  href="/tour/rajasthan-royal-heritage"
                  className="hover:text-white transition-colors"
                >
                  Grand Rajasthan Royalty (10D)
                </Link>
              </li>
              <li>
                <Link
                  href="/tour/char-dham-yatra-sacred"
                  className="hover:text-white transition-colors"
                >
                  Sacred Char Dham Yatra (12D)
                </Link>
              </li>
              <li>
                <Link
                  href="/tour/himachal-shimla-manali-delight"
                  className="hover:text-white transition-colors"
                >
                  Shimla Manali Alpine Escape (7D)
                </Link>
              </li>
              <li>
                <Link
                  href="/tour/same-day-agra-taj-mahal"
                  className="hover:text-white transition-colors"
                >
                  Same Day Taj Mahal Express
                </Link>
              </li>
              <li className="pt-1">
                <Link
                  href="/tours"
                  className="text-[#FFA000] font-bold hover:underline"
                >
                  Browse All Packages →
                </Link>
              </li>
            </ul>
          </div>

          {/* Taxi & Booking Quick Action */}
          <div>
            <h4 className="font-serif text-sm font-bold text-[#FFA000] tracking-wider uppercase mb-3">
              Taxi & Custom Plan
            </h4>
            <p className="text-xs text-white/75 mb-3 leading-relaxed">
              Have customized dates or need an executive chauffeur car for
              intercity trips?
            </p>

            <Link
              href="/taxi"
              className="block text-center py-2 px-3 rounded-xl border border-white/20 hover:border-white text-xs font-semibold text-white/90 hover:text-white transition-colors mb-2"
            >
              Explore Chauffeur Fleet
            </Link>

            <button
              onClick={onOpenBooking}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#F05A28] to-[#FFA000] text-[#24061A] text-xs font-bold shadow-md hover:brightness-110 transition-all mb-2 cursor-pointer"
            >
              Plan / Inquire Journey
            </button>

            <a
              href="https://wa.me/918527221039?text=Namaste%20Rangrez%20Holidays%2C%20I%20want%20to%20plan%20a%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        {/* Travel Personas / Styles Quick Links */}
        <div className="py-6 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="text-xs">
            <span className="text-[#FFA000] font-bold uppercase tracking-wider block sm:inline mr-2">
              Explore by Travel Persona:
            </span>
            <span className="text-white/60 text-[11px]">
              Tailored itineraries & calibrated chauffeur fleets for your
              specific companion style
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/travel-style/family"
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 text-xs text-white/90 border border-white/10 transition-colors"
            >
              👨‍👩‍👧‍👦 Family Holidays
            </Link>
            <Link
              href="/travel-style/honeymoon"
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 text-xs text-white/90 border border-white/10 transition-colors"
            >
              💍 Honeymoon & Couples
            </Link>
            <Link
              href="/travel-style/friends"
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 text-xs text-white/90 border border-white/10 transition-colors"
            >
              🎒 Friends & Groups
            </Link>
            <Link
              href="/travel-style/solo"
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 text-xs text-white/90 border border-white/10 transition-colors"
            >
              🧭 Solo Travel
            </Link>
            <Link
              href="/travel-style/corporate"
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 text-xs text-white/90 border border-white/10 transition-colors"
            >
              💼 Corporate Offsites
            </Link>
          </div>
        </div>

        {/* Internal links: taxi routes and travel guides */}
        <div className="py-5 border-b border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div>
            <div className="font-semibold text-[#FFA000] mb-2">Taxi Service from Delhi</div>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-white/70">
              <li><Link href="/taxi" className="inline-block py-1 hover:text-white">Delhi Taxi Service</Link></li>
              <li><Link href="/tempo-traveller-on-rent-delhi" className="inline-block py-1 hover:text-white">Tempo Traveller on Rent</Link></li>
              <li><Link href="/offers" className="inline-block py-1 hover:text-white">Offers &amp; Deals</Link></li>
              <li><Link href="/india-tours-from-uk" className="inline-block py-1 hover:text-white">India Tours from the UK</Link></li>
              <li className="pt-1">
                <Link href="/de" hrefLang="de" className="inline-block py-1 hover:text-white">Deutsch</Link>
                {' · '}
                <Link href="/fr" hrefLang="fr" className="inline-block py-1 hover:text-white">Français</Link>
                {' · '}
                <Link href="/es" hrefLang="es" className="inline-block py-1 hover:text-white">Español</Link>
              </li>
              {TAXI_ROUTES.map((r) => (
                <li key={r.id}>
                  <Link href={`/taxi/${r.id}`} className="inline-block py-1 hover:text-white">
                    {r.from} to {r.to} Taxi
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-[#FFA000] mb-2">Travel Guides</div>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-white/70">
              {FOOTER_GUIDES.map(([slug, label]) => (
                <li key={slug}>
                  <a href={`/blog/${slug}`} className="inline-block py-1 hover:text-white">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/#ai-travel-knowledge-hub"
              className="hover:text-[#FFA000] transition-colors"
            >
              Travel FAQs
            </a>
            <span>•</span>
            <a href="/blog" className="hover:text-white transition-colors">
              Travel Blog
            </a>
            <span>•</span>
            <Link href="/reviews" className="hover:text-white transition-colors">
              Traveler Reviews
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact & Offices
            </Link>
            <span>•</span>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 text-center text-[11px] text-white/40">
          © {new Date().getFullYear()} Rangrez Holidays. All rights reserved.
          Bespoke travel itineraries & luxury chauffeur services across India.
        </div>
      </div>
    </footer>
  );
};
