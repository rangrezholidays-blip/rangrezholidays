'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  CarFront,
  Castle,
  ChevronDown,
  Compass,
  Flame,
  Landmark,
  Map as MapIcon,
  Menu,
  MessageCircle,
  Mountain,
  MountainSnow,
  Phone,
  Tag,
  Triangle,
  X,
} from 'lucide-react';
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
  icon: typeof Compass;
  match: string[];
  /** Static blog pages are not Next routes, so they need a plain anchor. */
  external?: boolean;
  badge?: string;
  groups?: { title: string; links: MenuLink[] }[];
};

const NEW_YEAR = OFFERS.find((o) => o.id === 'new-year-tour-offer');
const newYearLive = () => Boolean(NEW_YEAR?.expires && Date.now() < Date.parse(`${NEW_YEAR.expires}T23:59:59+05:30`));

const DESTINATIONS: MenuLink[] = [
  { href: '/destination/delhi', label: 'Delhi', note: 'Old Delhi, Mughal tombs, markets' },
  { href: '/destination/agra', label: 'Agra', note: 'Taj Mahal and Agra Fort' },
  { href: '/destination/rajasthan', label: 'Rajasthan', note: 'Forts, palaces and desert' },
  { href: '/destination/uttarakhand', label: 'Uttarakhand', note: 'Char Dham, Rishikesh, hills' },
  { href: '/destination/himachal', label: 'Himachal', note: 'Shimla, Manali, Spiti' },
  { href: '/destinations', label: 'All destinations' },
];

const TOURS: { title: string; links: MenuLink[] }[] = [
  {
    title: 'Popular tours',
    links: [
      { href: '/golden-triangle-tour-packages', label: 'Golden Triangle tours', note: 'Delhi, Agra, Jaipur in 3 to 6 days' },
      { href: '/tour/same-day-agra-taj-mahal', label: 'Same-day Taj Mahal tour', note: 'Agra and back in a day' },
      { href: '/tour/rajasthan-royal-heritage', label: 'Rajasthan tour', note: 'Jaipur to Jaisalmer, 10 days' },
      { href: '/tour/char-dham-yatra-sacred', label: 'Char Dham Yatra', note: 'All four dhams from Delhi' },
      { href: '/tour/himachal-shimla-manali-delight', label: 'Shimla and Manali', note: 'Hills, snow and valleys' },
      { href: '/tours', label: 'All tour packages' },
    ],
  },
  {
    title: 'Travel styles',
    links: [
      { href: '/travel-style/family', label: 'Family holidays' },
      { href: '/travel-style/honeymoon', label: 'Honeymoon' },
      { href: '/offers/group-tour-packages-from-delhi', label: 'Group tours' },
      { href: '/travel-style/solo', label: 'Solo travel' },
      { href: '/travel-style/corporate', label: 'Corporate trips' },
      { href: '/india-tours-from-uk', label: 'Travelling from the UK' },
    ],
  },
];

const NAV: NavItem[] = [
  { label: 'Destinations', href: '/destinations', icon: MapIcon, match: ['/destination'], groups: [{ title: 'Where we travel', links: DESTINATIONS }] },
  { label: 'Tour packages', href: '/tours', icon: Compass, match: ['/tours', '/tour/', '/travel-style'], groups: TOURS },
  { label: 'Golden Triangle', href: '/golden-triangle-tour-packages', icon: Triangle, match: ['/golden-triangle'] },
  { label: 'Taj Mahal day trip', href: '/tour/same-day-agra-taj-mahal', icon: Landmark, match: ['/tour/same-day-agra'] },
  { label: 'Rajasthan', href: '/destination/rajasthan', icon: Castle, match: ['/destination/rajasthan'] },
  { label: 'Char Dham', href: '/tour/char-dham-yatra-sacred', icon: MountainSnow, match: ['/tour/char-dham'] },
  { label: 'Himachal', href: '/destination/himachal', icon: Mountain, match: ['/destination/himachal'] },
  { label: 'Taxi', href: '/taxi', icon: CarFront, match: ['/taxi', '/tempo-traveller'] },
  {
    label: 'Offers',
    href: '/offers',
    icon: Tag,
    match: ['/offers'],
    badge: 'Sale',
    groups: [{ title: 'Current offers', links: OFFERS.map((o) => ({ href: `/offers/${o.id}`, label: o.name, note: o.headline })) }],
  },
  { label: 'Travel guides', href: '/blog', icon: BookOpen, match: ['/blog'], external: true },
];

const WHATSAPP = whatsappLink('Namaste Rangrez Holidays, I want to plan a trip.');

function AnyLink({ href, external, className, children, onClick }: { href: string; external?: boolean; className: string; children: React.ReactNode; onClick?: () => void }) {
  return external ? (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

/** One item in the icon row. Dropdowns are positioned to the viewport so the scrolling row cannot clip them. */
function NavRowItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // A short delay lets the pointer travel from the button to the panel.
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };
  const pathname = usePathname();
  const Icon = item.icon;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', close, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', close);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const width = (item.groups?.length ?? 1) > 1 ? 520 : 300;
    setPos({ left: Math.max(12, Math.min(r.left, window.innerWidth - width - 12)), top: r.bottom });
  }, [open, item.groups]);

  const base = `group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[14px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#F05A28] ${
    active ? 'bg-[#4A0E35] text-white' : 'text-[#4A0E35] hover:bg-[#FAF1F5]'
  }`;
  const label = (
    <>
      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#FFB547]' : 'text-[#A53A0C]'}`} aria-hidden="true" />
      {item.label}
      {item.badge && (
        <span className="rounded-full bg-[#E0301E] px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">{item.badge}</span>
      )}
    </>
  );

  if (!item.groups) {
    return (
      <AnyLink href={item.href} external={item.external} className={base}>
        {label}
      </AnyLink>
    );
  }

  const wide = item.groups.length > 1;
  return (
    <div
      ref={wrap}
      className="relative shrink-0"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        const to = e.relatedTarget as Node | null;
        if (!wrap.current?.contains(to) && !panel.current?.contains(to)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link href={item.href} className={base} aria-current={active ? 'page' : undefined}>
          {label}
        </Link>
        <button
          type="button"
          aria-label={`Show ${item.label} menu`}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-ml-1 rounded-full p-1 text-[#735467] hover:text-[#4A0E35]"
        >
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
      {open &&
        createPortal(
        <div
          ref={panel}
          className="fixed z-[60] pt-2"
          style={{ left: pos.left, top: pos.top }}
          onMouseEnter={show}
          onMouseLeave={hide}
          onBlur={(e) => {
            const to = e.relatedTarget as Node | null;
            if (!wrap.current?.contains(to) && !panel.current?.contains(to)) setOpen(false);
          }}
        >
          <div
            className={`rh-drop grid gap-6 rounded-2xl border border-[#EADBDF] bg-white p-4 shadow-[0_24px_60px_-24px_rgba(74,14,53,0.45)] ${
              wide ? 'w-[520px] grid-cols-2' : 'w-[300px]'
            }`}
          >
            {item.groups.map((g) => (
              <div key={g.title}>
                <p className="mb-2 text-[13px] font-semibold text-[#735467]">{g.title}</p>
                <ul className="space-y-0.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="-mx-2 block rounded-lg px-2 py-1.5 outline-none hover:bg-[#FAF4F8] focus-visible:bg-[#FAF4F8]">
                        <span className="block text-[14px] font-semibold text-[#4A0E35]">{l.label}</span>
                        {l.note && <span className="block text-[13px] text-[#735467]">{l.note}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>,
          document.body
        )}
    </div>
  );
}

/** Slide-in panel holding the whole site map, the contact buttons and the language choice. */
function MenuDrawer({ open, onClose, onEnquire }: { open: boolean; onClose: () => void; onEnquire: () => void }) {
  const pathname = usePathname();
  useEffect(() => onClose(), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const sections: { title: string; links: (MenuLink & { external?: boolean })[] }[] = [
    { title: 'Tour packages', links: TOURS[0].links },
    { title: 'Destinations', links: DESTINATIONS },
    { title: 'Travel styles', links: TOURS[1].links },
    {
      title: 'Taxi from Delhi',
      links: [
        { href: '/taxi', label: 'All taxi routes and cars' },
        { href: '/taxi/delhi-to-agra', label: 'Delhi to Agra taxi' },
        { href: '/taxi/delhi-to-jaipur', label: 'Delhi to Jaipur taxi' },
        { href: '/tempo-traveller-on-rent-delhi', label: 'Tempo Traveller on rent' },
      ],
    },
    { title: 'Offers', links: OFFERS.map((o) => ({ href: `/offers/${o.id}`, label: o.name })) },
    {
      title: 'More',
      links: [
        { href: '/blog', label: 'Travel guides', external: true },
        { href: '/contact', label: 'Contact us' },
      ],
    },
  ];

  return (
    <div className={`fixed inset-0 z-[80] ${open ? '' : 'pointer-events-none'}`} inert={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#24061A]/50 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EADBDF] px-5 py-4">
          <Logo size="md" variant="dark" className="[&_img]:h-10" />
          <button type="button" onClick={onClose} aria-label="Close menu" className="rounded-full border border-[#EADBDF] p-2.5 text-[#4A0E35] hover:bg-[#FAF4F8]">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Site menu" className="flex-1 overflow-y-auto px-5 py-5" data-lenis-prevent>
          <div className="grid gap-7 sm:grid-cols-2">
            {sections.map((s) => (
              <div key={s.title}>
                <p className="text-[13px] font-semibold text-[#735467]">{s.title}</p>
                <ul className="mt-2 space-y-1">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <AnyLink href={l.href} external={l.external} onClick={onClose} className="block py-1 text-[15px] font-semibold text-[#4A0E35] hover:text-[#A53A0C]">
                        {l.label}
                      </AnyLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-[#EADBDF] pt-5">
            <LanguageSwitcher compact />
          </div>
        </nav>
        <div className="grid grid-cols-2 gap-2 border-t border-[#EADBDF] p-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquire();
            }}
            className="col-span-2 rounded-full bg-[#F05A28] py-3 font-semibold text-white hover:bg-[#D9481A]"
          >
            Enquire now
          </button>
          <a href={PHONE_TEL} className="flex items-center justify-center gap-2 rounded-full border border-[#EADBDF] py-3 text-[15px] font-semibold text-[#4A0E35]">
            <Phone className="h-4 w-4" /> Call us
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-[15px] font-semibold text-[#06361F]">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [barClosed, setBarClosed] = useState(false);
  const [live, setLive] = useState(false);
  const pathname = usePathname() || '/';
  const closeMenu = React.useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setLive(newYearLive());
    setBarClosed(sessionStorage.getItem('rh-bar-closed') === '1');
  }, []);

  const isActive = (item: NavItem) => item.match.some((m) => pathname.startsWith(m));

  return (
    <>
      {/* Announcement bar: the live offer, dismissible for this visit */}
      {!barClosed && (
        <div className="relative bg-[linear-gradient(90deg,#FFF4E0_0%,#FFE9DD_50%,#FCE7EF_100%)] text-[#24131E]">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-3 gap-y-1 px-10 py-1.5 sm:px-12">
            <span className="hidden shrink-0 rounded-full bg-[#24061A] px-2.5 py-0.5 text-[12px] font-bold text-white sm:inline-block">
              {live ? 'Limited time' : 'Free with tours'}
            </span>
            <Link
              href={live ? '/offers/new-year-tour-offer' : '/offers/free-delhi-airport-pickup'}
              className="group flex min-w-0 items-center gap-2 text-[13px] sm:text-[14px]"
            >
              <Flame className="h-4 w-4 shrink-0 text-[#F05A28]" aria-hidden="true" />
              <span className="truncate">
                <strong className="font-bold">{live ? 'New Year Special' : 'Free Delhi airport pickup'}</strong>
                {live && <span>: 25% off</span>}
                <span className="hidden md:inline">
                  {live ? ' every tour and taxi, book by 31 December' : ' on multi-day tours from Delhi'}
                </span>
              </span>
              <span className="ml-1 hidden shrink-0 items-center gap-1 rounded-full bg-[#24061A] px-3 py-0.5 text-[12px] font-bold text-white transition-colors group-hover:bg-[#F05A28] sm:inline-flex">
                Book now <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
          <button
            type="button"
            aria-label="Close announcement"
            onClick={() => {
              setBarClosed(true);
              sessionStorage.setItem('rh-bar-closed', '1');
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#4A0E35] hover:bg-white/60 sm:right-4"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Brand row: logo and the ways to reach us */}
      <div className="bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.25rem] lg:px-8">
          <Link href="/" aria-label="Rangrez Holidays home" className="flex shrink-0 items-center">
            <Logo size="md" variant="dark" className="[&_img]:h-10 lg:[&_img]:h-12" />
          </Link>

          <div className="flex items-center gap-2">
            <div className="hidden xl:block">
              <LanguageSwitcher />
            </div>
            <a
              href={PHONE_TEL}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E3D2D9] px-2.5 text-[14px] font-semibold text-[#24131E] transition-colors hover:border-[#4A0E35] md:px-4"
            >
              <Phone className="h-4 w-4 text-[#4A0E35]" aria-hidden="true" />
              <span className="hidden md:inline">{PHONE_DISPLAY}</span>
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_16px_-8px_rgba(37,211,102,0.8)] transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42a9.37 9.37 0 0 1 9.42 9.43c0 5.2-4.23 9.42-9.42 9.42m8.02-17.44A11.26 11.26 0 0 0 12.05.74C5.8.74.71 5.82.71 12.07c0 2 .52 3.95 1.52 5.66L.62 23.6l6.01-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.33-5.08 11.34-11.33 0-3.03-1.18-5.88-3.32-8.02" />
              </svg>
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden h-10 items-center rounded-full bg-[#F05A28] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#D9481A] sm:inline-flex"
            >
              Enquire now
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E3D2D9] px-3 text-[14px] font-semibold text-[#24131E] transition-colors hover:border-[#4A0E35] sm:px-4"
            >
              <span className="hidden sm:inline">Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Icon menu row: stays pinned while the page scrolls */}
      <header data-site-sticky className="sticky top-0 z-40 border-y border-[#EADBDF] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-2 sm:px-4 lg:px-6">
          <div className="relative min-w-0 flex-1">
          <nav aria-label="Main" className="no-scrollbar overflow-x-auto">
            <ul className="flex items-center gap-0.5 py-1.5 pr-10">
              {NAV.map((item) => (
                <li key={item.label} className="shrink-0">
                  <NavRowItem item={item} active={isActive(item)} />
                </li>
              ))}
            </ul>
          </nav>
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent" />
          </div>
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden shrink-0 rounded-full bg-[#4A0E35] px-3.5 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#6B1550] lg:inline-flex"
          >
            Get a free plan
          </button>
        </div>
      </header>

      <MenuDrawer open={menuOpen} onClose={closeMenu} onEnquire={onOpenBooking} />
    </>
  );
};
