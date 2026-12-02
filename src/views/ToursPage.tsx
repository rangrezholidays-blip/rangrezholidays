import React from 'react';
import Link from 'next/link';
import { LeadForm } from '../components/LeadForm';
import { TOUR_PACKAGES } from '../data/toursData';
import { HOME_TOUR_GROUPS } from '../data/homeContent';

const thumb = (url: string) => url.replace(/w=\d+/, 'w=320');
const shortDuration = (d: string) => d.replace(/\s*\(.*\)/, '');

type Group = { id: string; heading: string; intro: string; href: string; linkLabel: string; tours: { id: string; label: string }[] };

const INTROS: Record<string, { id: string; heading: string; intro: string; linkLabel: string }> = {
  Rajasthan: {
    id: 'rajasthan',
    heading: 'Rajasthan tour packages',
    intro: 'Forts, palaces and the Thar desert: Jaipur, Udaipur, Jodhpur and Jaisalmer by private car from Delhi.',
    linkLabel: 'Rajasthan travel guide',
  },
  Uttarakhand: {
    id: 'uttarakhand',
    heading: 'Uttarakhand tours and Char Dham Yatra packages',
    intro: 'Char Dham and Do Dham yatra, Haridwar and Rishikesh on the Ganga, and the hill towns of Nainital and Mussoorie.',
    linkLabel: 'Uttarakhand travel guide',
  },
  Himachal: {
    id: 'himachal',
    heading: 'Himachal tour packages',
    intro: 'Shimla, Kullu and Manali, a Manali honeymoon, and the high road through Spiti Valley.',
    linkLabel: 'Himachal travel guide',
  },
  'Day trips from Delhi': {
    id: 'same-day',
    heading: 'Day trips from Delhi',
    intro: 'Out in the morning, back the same night, with a private car and driver.',
    linkLabel: '',
  },
};

// Golden Triangle first (the most searched), then the homepage's region groups.
// Any tour not placed in a group is still listed at the end, so the page always shows the full catalogue.
function buildGroups(): Group[] {
  const groups: Group[] = [
    {
      id: 'golden-triangle',
      heading: 'Golden Triangle and Taj Mahal tours',
      intro: 'Delhi, Agra and Jaipur in one loop, or the Taj Mahal in a single day from Delhi.',
      href: '/golden-triangle-tour-packages',
      linkLabel: 'Golden Triangle tours in 3 to 6 days',
      tours: [
        { id: 'golden-triangle-classic', label: 'Golden Triangle tour package' },
        { id: 'same-day-agra-taj-mahal', label: 'Same-day Taj Mahal tour from Delhi' },
      ],
    },
    ...HOME_TOUR_GROUPS.map((g) => {
      const meta = INTROS[g.region] ?? { id: g.region.toLowerCase().replace(/\W+/g, '-'), heading: `${g.region} tours`, intro: '', linkLabel: '' };
      return { ...meta, href: g.href, tours: g.tours };
    }),
  ];
  const placed = new Set(groups.flatMap((g) => g.tours.map((t) => t.id)));
  const rest = TOUR_PACKAGES.filter((t) => !placed.has(t.id));
  if (rest.length) {
    groups.push({
      id: 'more',
      heading: 'More tour packages',
      intro: '',
      href: '',
      linkLabel: '',
      tours: rest.map((t) => ({ id: t.id, label: t.title })),
    });
  }
  return groups.map((g) => ({ ...g, tours: g.tours.filter((t) => TOUR_PACKAGES.some((p) => p.id === t.id)) }));
}

const STYLES = [
  { href: '/travel-style/family', label: 'Family tours' },
  { href: '/travel-style/honeymoon', label: 'Honeymoon packages' },
  { href: '/travel-style/solo', label: 'Solo trips' },
  { href: '/travel-style/corporate', label: 'Corporate trips' },
  { href: '/offers/group-tour-packages-from-delhi', label: 'Group tours' },
  { href: '/india-tours-from-uk', label: 'India tours from the UK' },
];

export function ToursPage() {
  const groups = buildGroups();

  return (
    <div className="bg-[#FAF7F5]">
      {/* Hero: the keyword headline and the enquiry form share the first screen */}
      <section className="relative isolate overflow-hidden bg-[#24061A]">
        <img
          src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2000&auto=format&fit=crop"
          alt="The Taj Mahal framed by a carved gateway in Agra"
          fetchPriority="high"
          className="rh-photo absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(36,6,26,0.95)_0%,rgba(74,14,53,0.84)_45%,rgba(74,14,53,0.3)_100%)]" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="text-white">
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
              <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>India Tour Packages</span>
              <span className="rh-line block" style={{ '--i': 1 } as React.CSSProperties}>from Delhi</span>
            </h1>
            <p className="rh-line mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={{ '--i': 2 } as React.CSSProperties}>
              Private tours of the Golden Triangle, Rajasthan, Char Dham, Rishikesh, Shimla, Manali and Spiti. Each one
              has its own car and driver, licensed guides at the main monuments, hotels you choose, and dates that suit you.
            </p>
            <nav aria-label="Tours by region" className="rh-line mt-7" style={{ '--i': 3 } as React.CSSProperties}>
              <ul className="flex max-w-xl flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
                {groups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="whitespace-nowrap text-white underline decoration-white/35 underline-offset-4 hover:decoration-[#FFA000]">
                      {g.heading.replace(/ (tour packages|tours.*)$/i, '') || g.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <LeadForm source="Tours listing hero form" className="rh-card" />
        </div>
      </section>

      {/* Tours grouped by region */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="space-y-16 md:space-y-20">
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-24 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
              <div>
                <h2 id={`${g.id}-h`} className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-4xl">
                  {g.heading}
                </h2>
                {g.intro && <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#5C4452] md:text-base">{g.intro}</p>}
                {g.href && g.linkLabel && (
                  <Link href={g.href} className="mt-4 inline-block text-[15px] font-semibold text-[#A53A0C] hover:underline">
                    {g.linkLabel}
                  </Link>
                )}
              </div>

              <ul className="mt-6 border-t border-[#E3D2D9] lg:mt-0">
                {g.tours.map(({ id, label }) => {
                  const t = TOUR_PACKAGES.find((p) => p.id === id)!;
                  return (
                    <li key={id} className="border-b border-[#E3D2D9]">
                      <Link href={`/tour/${id}`} className="group -mx-3 flex items-start gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-white sm:items-center sm:gap-5">
                        <img src={thumb(t.heroImage)} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-lg object-cover sm:h-24 sm:w-32" />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-xl font-semibold leading-snug text-[#24131E] group-hover:text-[#A53A0C]">{label}</h3>
                          <span className="mt-0.5 block text-[15px] text-[#5C4452]">{t.title}</span>
                          <span className="mt-1 block text-sm text-[#735467]">
                            {shortDuration(t.duration)} · {t.destinations.slice(0, 5).join(', ')}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-16 max-w-3xl text-[15px] leading-relaxed text-[#5C4452]">
          Planning for a particular group?{' '}
          {STYLES.map((s, i) => (
            <span key={s.href}>
              {i > 0 && (i === STYLES.length - 1 ? ' and ' : ', ')}
              <Link href={s.href} className="font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]">
                {s.label}
              </Link>
            </span>
          ))}
          . Only need a car?{' '}
          <Link href="/taxi" className="font-semibold text-[#4A0E35] underline decoration-[#E3D2D9] underline-offset-4 hover:decoration-[#4A0E35]">
            Taxi service from Delhi
          </Link>
          .
        </p>
      </div>

      {/* Closing request on the plum band */}
      <section aria-labelledby="plan-h" className="bg-[#4A0E35]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:px-8">
          <div className="text-white">
            <h2 id="plan-h" className="font-serif text-3xl font-semibold leading-tight md:text-5xl">
              Not sure which tour fits? Tell us your dates.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Any of these tours can be shortened, lengthened or combined. We send a day-by-day plan with hotels, car and
              guides to your WhatsApp. No payment is needed to get a plan, and nothing is booked until you say yes.
            </p>
          </div>
          <LeadForm source="Tours listing closing form" title="Send your trip request" />
        </div>
      </section>
    </div>
  );
}
