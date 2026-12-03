# Rangrez Holidays redesign brief (lead generation)

Site: rangrezholidays.com, Next.js 16 app router + Tailwind v4 + lucide-react. Private India tours and taxis from Delhi.
Goal of every page: get a lead (enquiry form, WhatsApp or call). Pages must stay SEO/AEO/GEO friendly.

## The reference implementation (read these first)
- `src/views/HomePage.tsx`: the new design language. Copy its patterns.
- `src/components/LeadForm.tsx`: the inline enquiry form. Props: `source` (string, required, e.g. "Taxi route page: delhi-to-agra"), `trip?` (pre-selected trip text), `title?`, `note?`, `tone?: 'card' | 'plain'`.
- `src/app/globals.css`: fonts (`font-serif` = Fraunces for headings, `font-sans` = Instrument Sans), `.rh-faq` details animation (use `<details className="rh-faq">` + `<Plus className="rh-plus" />` as in HomePage), `.rh-line`/`.rh-photo`/`.rh-card` hero load animation.

## Tokens
- Plum `#4A0E35` (headings, dark bands), deep plum `#24061A` (hero/footer backgrounds), saffron `#F05A28` (primary action buttons only, hover `#D9481A`), marigold `#FFA000` (accents on dark only), paper `#FAF7F5` (page bg), white sections alternate, ink `#24131E`, body text `#5C4452`, muted `#735467`, lines `#EADBDF` / `#E3D2D9`, link `#A53A0C`, WhatsApp green text `#0F7A4D`.
- Type scale: h1 `text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05]`; h2 `text-3xl md:text-4xl/5xl font-semibold leading-tight`; h3 `text-xl/2xl font-semibold`. Body `text-[15px]`–`text-lg`, `leading-relaxed`. Minimum text size 13px (no `text-[10px]`/`text-[11px]`/`text-xs` body copy). Line length under ~70ch (`max-w-2xl`/`max-w-[68ch]`).
- Layout: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`, sections `py-16 md:py-24`, alternate paper and white backgrounds, left-aligned text.

## Rules
1. KEEP all SEO substance: every h1/h2 keyword, metadata, JSON-LD scripts, FAQ text (and FAQ schema must match the visible text), internal links, breadcrumbs, data-driven content (itineraries, inclusions, distances, etc.). You may reorder, re-style and tighten wording of decorative copy, but not drop real information.
2. Put a `LeadForm` on every page you own: in the hero (right column, like HomePage) or a sticky sidebar, and a closing plum band with a second LeadForm (like HomePage's last section). Buttons that opened the modal via `onOpenBooking` may stay as secondary actions, but the inline form is primary.
3. NO prices, fares or ₹/$ amounts anywhere. NO invented facts, numbers, ratings, review counts, awards, "2,400+ travellers" etc. If existing copy has such unverifiable claims, remove them. Do not use stock-photo "customer reviews".
4. Avoid template tells: no tracked ALL-CAPS eyebrow labels above headings, no emoji, no gradient buttons (`bg-gradient-to-r` on buttons), no "→" appended to links, no identical shadowed rounded-3xl cards for everything. Use lists, tables, rows with thumbnails, hairline dividers, and photo tiles where content suits. Numbered markers only for real sequences (itinerary days, steps).
5. Motion (updated 2026-12-03, owner asked for a smooth GSAP motion site): Lenis smooth scroll + GSAP ScrollTrigger/SplitText live in `src/components/motion/MotionRoot.tsx` (mounted once in AppShell). Opt in with data attributes, no per-page JS: `data-anim="fade" | "stagger" | "clip" | "parallax" | "hero-parallax" | "hscroll" (+ `data-hscroll-track`) | "draw"`, `data-magnetic` on a button. Every `main section h2` gets a word reveal automatically (`data-anim="none"` opts out). Keep the CSS hero load sequence (`rh-line`, `rh-photo`, `rh-card`). All motion is skipped under prefers-reduced-motion, and content must be visible without JS (only use gsap.from). Scrollable panels need `overflow-y-auto` or `data-lenis-prevent`. Keep focus visible.
   Header (2026-12-03, owner's reference design): dismissible offer bar, brand row (phone pill, WhatsApp circle, Enquire, Menu drawer), then a sticky icon menu row (`header[data-site-sticky]`). The cinematic `BannerCarousel` deliberately uses spaced capitals; that is the one exception to rule 4. Offer pages are Google Ads landing pages: countdown (`components/offer/OfferCountdown`), form above the fold, trust strip, inclusion icon cards, tour cards, 3 steps, FAQ and terms.
   Reusable pieces: `components/home/Carousel.tsx` (swipe row + arrows + progress), `TourCard`/`TourExplorer` (filter chips + tour cards), `FleetRow`, `TripSearch`, `HeroVideo`, `components/tour/TourSectionNav.tsx` (sticky in-page tabs + "Itinerary PDF" print).
6. Images: keep `alt` text meaningful; hero image `fetchPriority="high"`, others `loading="lazy"`.
7. Prefer server components. If a view uses `useApp()`/state it must stay `'use client'`; that's fine (LeadForm is client).
8. Mobile first: check that nothing overflows at 375px (use `flex-wrap`, `min-w-0`, `whitespace-nowrap` on short links).

## Process constraints
- Edit ONLY the files assigned to you. Shared components (LeadForm, Navbar, Footer, globals.css, data files) are read-only unless your task says otherwise; if you need a data change, report it instead.
- Verify with `npx tsc --noEmit -p .` (ignore errors that are only in `.next/types`). Do NOT run `npm run build`, `next dev` or `next start` (other agents work in the same tree). Do not commit.
- Read `node_modules/next/dist/docs/` for any Next API you are unsure of (this Next version has breaking changes).
- Finish with a short report: files changed, what each page now looks like (sections in order), any claims/prices you removed, anything you could not do.
