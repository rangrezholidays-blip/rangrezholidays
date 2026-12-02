'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu, X, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';
import { OFFERS } from '../data/offersData';

interface NavbarProps {
  onOpenBooking: () => void;
}

type MenuLink = { href: string; label: string; note?: string };
type NavItem = {
  label: string;
  href: string;
  match: string[];
  /** Static blog pages are not Next routes, so they need a plain anchor. */
  external?: boolean;
  groups?: { title: string; links: MenuLink[] }[];
};

const NAV: NavItem[] = [
  {
    label: 'Destinations',
    href: '/destinations',
    match: ['/destination'],
    groups: [
      {
        title: 'Where we travel',
        links: [
          { href: '/destination/delhi', label: 'Delhi', note: 'Old Delhi, Mughal tombs, markets' },
          { href: '/destination/agra', label: 'Agra', note: 'Taj Mahal and Agra Fort' },
          { href: '/destination/rajasthan', label: 'Rajasthan', note: 'Forts, palaces and desert' },
          { href: '/destination/uttarakhand', label: 'Uttarakhand', note: 'Char Dham, Rishikesh, hills' },
          { href: '/destination/himachal', label: 'Himachal', note: 'Shimla, Manali, Spiti' },
        ],
      },
    ],
  },
  {
    label: 'Tours',
    href: '/tours',
    match: ['/tour', '/travel-style'],
    groups: [
      {
        title: 'Popular tours',
        links: [
          { href: '/golden-triangle-tour-packages', label: 'Golden Triangle tours' },
          { href: '/tour/same-day-agra-taj-mahal', label: 'Same day Taj Mahal tour' },
          { href: '/tour/rajasthan-royal-heritage', label: 'Rajasthan tour' },
          { href: '/tour/char-dham-yatra-sacred', label: 'Char Dham Yatra' },
          { href: '/tour/himachal-shimla-manali-delight', label: 'Shimla and Manali' },
          { href: '/tours', label: 'All tour packages' },
        ],
      },
      {
        title: 'Travel styles',
        links: [
          { href: '/travel-style/family', label: 'Family holidays' },
          { href: '/travel-style/honeymoon', label: 'Honeymoon' },
          { href: '/travel-style/friends', label: 'Friends and groups' },
          { href: '/travel-style/solo', label: 'Solo travel' },
          { href: '/travel-style/corporate', label: 'Corporate trips' },
          { href: '/india-tours-from-uk', label: 'Travelling from the UK' },
        ],
      },
    ],
  },
  { label: 'Taxi', href: '/taxi', match: ['/taxi', '/tempo-traveller'] },
  { label: 'Reviews', href: '/reviews', match: ['/reviews'] },
  {
    label: 'Offers',
    href: '/offers',
    match: ['/offers'],
    groups: [
      {
        title: 'Current offers',
        links: OFFERS.map((o) => ({ href: `/offers/${o.id}`, label: o.name, note: o.headline })),
      },
    ],
  },
  { label: 'Blog', href: '/blog', match: ['/blog'], external: true },
];

const WHATSAPP = whatsappLink('Namaste Rangrez Holidays, I want to plan a trip.');

function NavLink({ item, className, onClick }: { item: MenuLink & { external?: boolean }; className: string; onClick?: () => void }) {
  return item.external ? (
    <a href={item.href} className={className} onClick={onClick}>
      {item.label}
    </a>
  ) : (
    <Link href={item.href} className={className} onClick={onClick}>
      {item.label}
    </Link>
  );
}

function DesktopDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const wide = (item.groups?.length ?? 0) > 1;
  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link href={item.href} className={linkClass(active)} aria-current={active ? 'page' : undefined}>
          {item.label}
        </Link>
        <button
          type="button"
          aria-label={`Show ${item.label} menu`}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-ml-2 p-1 rounded text-[#735467] hover:text-[#4A0E35] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F05A28]"
        >
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="absolute left-0 top-full pt-3 z-50">
          <div
            className={`bg-white rounded-xl border border-[#EADBDF] shadow-[0_18px_40px_-18px_rgba(74,14,53,0.35)] p-5 grid gap-8 ${
              wide ? 'grid-cols-2 w-[30rem]' : 'w-72'
            }`}
          >
            {item.groups!.map((g) => (
              <div key={g.title}>
                <p className="text-xs font-semibold text-[#735467] mb-2">{g.title}</p>
                <ul className="space-y-0.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="block rounded-lg px-2 py-1.5 -mx-2 hover:bg-[#FAF4F8] focus-visible:bg-[#FAF4F8] outline-none"
                      >
                        <span className="block text-sm font-semibold text-[#4A0E35]">{l.label}</span>
                        {l.note && <span className="block text-xs text-[#735467]">{l.note}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const linkClass = (active: boolean) =>
  `relative whitespace-nowrap px-3 py-2 text-[0.9375rem] font-semibold transition-colors outline-none rounded focus-visible:ring-2 focus-visible:ring-[#F05A28] ${
    active
      ? 'text-[#4A0E35] after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#F05A28]'
      : 'text-[#4A0E35]/80 hover:text-[#4A0E35]'
  }`;

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname() || '/';

  useEffect(() => setMobileMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isActive = (item: NavItem) => item.match.some((m) => pathname.startsWith(m));

  return (
    <>
      {/* Utility strip: scrolls away; the main bar below stays pinned */}
      <div className="hidden lg:block bg-[#24061A] text-white/85 text-[0.8125rem]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between">
          <Link href="/offers/new-year-tour-offer" className="hover:text-white">
            <span className="font-semibold text-[#FFA000]">New Year offer: 25% off all tours and taxi.</span>{' '}
            <span className="underline underline-offset-2">Book by 31 December</span>
          </Link>
          <div className="flex items-center gap-5">
            <a href={PHONE_TEL} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="w-3.5 h-3.5 text-[#FFA000]" />
              {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <MessageCircle className="w-3.5 h-3.5 text-[#FFA000]" />
              WhatsApp
            </a>
            <div className="[&_button]:text-white/85 [&_button]:hover:bg-white/10 [&_button]:py-1">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EADBDF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[4.5rem] flex items-center justify-between gap-6">
          <Link href="/" aria-label="Rangrez Holidays home" className="shrink-0 flex items-center">
            <Logo size="md" variant="dark" className="[&_img]:h-12" />
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV.map((item) =>
              item.groups ? (
                <DesktopDropdown key={item.label} item={item} active={isActive(item)} />
              ) : (
                <NavLink key={item.label} item={item} className={linkClass(isActive(item))} />
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center whitespace-nowrap px-5 py-2.5 rounded-lg bg-[#4A0E35] hover:bg-[#6B1550] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A28]"
            >
              Enquire Now
            </button>
            <a
              href={PHONE_TEL}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className="lg:hidden p-2.5 rounded-lg text-[#4A0E35] hover:bg-[#FAF4F8]"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-lg text-[#4A0E35] hover:bg-[#FAF4F8] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden border-t border-[#EADBDF] bg-white max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
          >
            <nav aria-label="Main" className="px-4 sm:px-6 py-4">
              <ul className="divide-y divide-[#F0E6EC]">
                {NAV.map((item) => (
                  <li key={item.label} className="py-1">
                    <NavLink
                      item={item}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-2.5 text-base font-semibold ${isActive(item) ? 'text-[#F05A28]' : 'text-[#4A0E35]'}`}
                    />
                    {item.groups && (
                      <ul className="pb-2 grid grid-cols-2 gap-x-4">
                        {item.groups.flatMap((g) => g.links).map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1.5 text-sm text-[#735467] hover:text-[#4A0E35]"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li className="py-1">
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-base font-semibold text-[#4A0E35]">
                    Contact
                  </Link>
                </li>
              </ul>

              <div className="mt-4 pt-4 border-t border-[#EADBDF]">
                <LanguageSwitcher compact />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="col-span-2 py-3 rounded-lg bg-[#4A0E35] text-white text-sm font-semibold cursor-pointer"
                >
                  Enquire Now
                </button>
                <a href={PHONE_TEL} className="flex items-center justify-center gap-2 py-3 rounded-lg border border-[#EADBDF] text-[#4A0E35] text-sm font-semibold">
                  <Phone className="w-4 h-4" /> Call us
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg border border-emerald-600/40 text-emerald-700 text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
