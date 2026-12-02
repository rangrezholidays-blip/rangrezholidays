import Link from 'next/link';
import { CheckCircle2, Clock, MapPin, Sun, Users, XCircle } from 'lucide-react';
import { EnquiryCtas } from '../components/EnquiryCtas';
import { TOUR_PACKAGES } from '../data/toursData';
import { SITE_URL } from '../data/seoData';
import type { LocaleContent, LocalizedTour } from '../data/i18n';
import { TRANSLATED_TOUR_IDS, type ForeignLocale, type TranslatedTourId } from '../lib/i18n';

const card = 'bg-white rounded-3xl border border-[#EADBDF] p-6 md:p-8 shadow-xs';
const h2 = 'font-serif text-2xl md:text-3xl font-bold text-[#4A0E35] mb-4';

function ctaLabels(c: LocaleContent) {
  return { enquire: c.ui.enquireNow, whatsapp: c.ui.whatsapp, call: c.ui.call, whatsappText: c.ui.whatsappMessage };
}

function heroImage(id: string) {
  return TOUR_PACKAGES.find((t) => t.id === id)?.heroImage ?? '';
}

function Faqs({ title, faqs }: { title: string; faqs: { question: string; answer: string }[] }) {
  return (
    <section className={card}>
      <h2 className={h2}>{title}</h2>
      <div className="divide-y divide-[#F0E6EC]">
        {faqs.map((f) => (
          <details key={f.question} className="py-3 group">
            <summary className="cursor-pointer font-bold text-[#4A0E35] list-none flex justify-between gap-4">
              <span>{f.question}</span>
              <span className="text-[#F05A28] group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-2 text-[#5C4452] leading-relaxed">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function faqLd(faqs: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
}

function TourCards({ locale, c, exclude }: { locale: ForeignLocale; c: LocaleContent; exclude?: string }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {TRANSLATED_TOUR_IDS.filter((id) => id !== exclude).map((id) => {
        const t = c.tours[id];
        return (
          <Link
            key={id}
            href={`/${locale}/tour/${id}`}
            className="group bg-white rounded-3xl border border-[#EADBDF] overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImage(id)} alt={t.title} loading="lazy" className="h-44 w-full object-cover" />
            <div className="p-5">
              <div className="text-xs font-bold text-[#F05A28] mb-1">{t.duration}</div>
              <h3 className="font-serif text-lg font-bold text-[#4A0E35] group-hover:text-[#F05A28]">{t.title}</h3>
              <p className="text-sm text-[#5C4452] mt-2 line-clamp-3">{t.tagline}</p>
              <span className="inline-block mt-3 text-sm font-bold text-[#F05A28]">{c.ui.viewTour} →</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function LocalizedHomeView({ locale, c }: { locale: ForeignLocale; c: LocaleContent }) {
  const h = c.home;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/${locale}#webpage`,
        url: `${SITE_URL}/${locale}`,
        name: h.seoTitle,
        description: h.metaDescription,
        inLanguage: locale,
        about: { '@id': `${SITE_URL}/#organization` },
      },
      { ...faqLd(h.faqs), inLanguage: locale },
    ],
  };
  return (
    <div lang={locale} className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative bg-[#24061A] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroImage('golden-triangle-classic')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <h1 className="font-serif text-4xl md:text-5xl font-bold max-w-3xl leading-tight">{h.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90 leading-relaxed">{h.heroIntro}</p>
          <p className="mt-3 text-sm font-bold text-[#FFA000]">{c.ui.freeQuote}</p>
          <EnquiryCtas topic={h.h1} labels={ctaLabels(c)} className="mt-6" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <section>
          <h2 className={h2}>{h.toursTitle}</h2>
          <TourCards locale={locale} c={c} />
        </section>

        <section className={card}>
          <h2 className={h2}>{h.whyTitle}</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {h.whyPoints.map((p) => (
              <div key={p.title} className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-[#4A0E35]">{p.title}</h3>
                  <p className="text-[#5C4452] leading-relaxed">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={card}>
          <h2 className={h2}>{h.howTitle}</h2>
          <ol className="grid md:grid-cols-4 gap-5">
            {h.howSteps.map((s, i) => (
              <li key={s.title}>
                <div className="w-9 h-9 rounded-full bg-[#F05A28] text-white font-bold flex items-center justify-center mb-2">{i + 1}</div>
                <h3 className="font-bold text-[#4A0E35]">{s.title}</h3>
                <p className="text-sm text-[#5C4452] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={card}>
          <h2 className={h2}>{h.regionsTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {h.regions.map((r) => (
              <div key={r.name}>
                <h3 className="font-bold text-[#4A0E35] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#F05A28]" />
                  {r.name}
                </h3>
                <p className="text-[#5C4452] leading-relaxed text-sm mt-1">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={card}>
          <h2 className={h2}>{h.bestTimeTitle}</h2>
          <p className="text-[#5C4452] leading-relaxed">{h.bestTimeText}</p>
        </section>

        <Faqs title={c.ui.faqTitle} faqs={h.faqs} />

        <section className="rounded-3xl bg-[#4A0E35] text-white p-8 md:p-10">
          <h2 className="font-serif text-2xl md:text-3xl font-bold">{h.ctaTitle}</h2>
          <p className="mt-3 text-white/90 max-w-2xl">{h.ctaText}</p>
          <EnquiryCtas topic={h.h1} labels={ctaLabels(c)} className="mt-6" />
        </section>

        <p className="text-sm text-[#735467]">
          {c.ui.englishSiteNote}{' '}
          <Link href="/" hrefLang="en" className="font-bold text-[#F05A28] underline">
            {c.ui.englishSiteLink}
          </Link>
        </p>
      </div>
    </div>
  );
}

export function LocalizedTourView({
  locale,
  c,
  id,
}: {
  locale: ForeignLocale;
  c: LocaleContent;
  id: TranslatedTourId;
}) {
  const t: LocalizedTour = c.tours[id];
  const url = `${SITE_URL}/${locale}/tour/${id}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        '@id': `${url}#trip`,
        name: t.title,
        description: t.metaDescription,
        url,
        inLanguage: locale,
        image: heroImage(id),
        touristType: 'International travellers',
        itinerary: {
          '@type': 'ItemList',
          itemListElement: t.itinerary.map((d, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'TouristAttraction', name: d.title, description: d.description },
          })),
        },
        provider: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.ui.home, item: `${SITE_URL}/${locale}` },
          { '@type': 'ListItem', position: 2, name: t.title, item: url },
        ],
      },
      { ...faqLd(t.faqs), inLanguage: locale },
    ],
  };
  const facts = [
    { icon: Clock, label: c.ui.duration, value: t.duration },
    { icon: MapPin, label: c.ui.destinations, value: t.destinations.join(' · ') },
    { icon: Sun, label: c.ui.bestTime, value: t.bestTimeToVisit },
    { icon: Users, label: c.ui.groupSize, value: t.groupSize },
  ];
  return (
    <div lang={locale} className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="relative bg-[#24061A] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroImage(id)} alt={t.title} className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-white/80 mb-4">
            <Link href={`/${locale}`} className="hover:underline">
              {c.ui.home}
            </Link>{' '}
            / <span>{c.ui.tours}</span>
          </nav>
          <h1 className="font-serif text-3xl md:text-5xl font-bold max-w-3xl leading-tight">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{t.tagline}</p>
          <EnquiryCtas topic={t.title} labels={ctaLabels(c)} className="mt-6" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map((f) => (
            <div key={f.label} className="bg-white rounded-2xl border border-[#EADBDF] p-4">
              <dt className="text-xs font-bold uppercase tracking-wide text-[#735467] flex items-center gap-1.5">
                <f.icon className="w-4 h-4 text-[#F05A28]" />
                {f.label}
              </dt>
              <dd className="mt-1 font-bold text-[#4A0E35] text-sm">{f.value}</dd>
            </div>
          ))}
        </dl>

        <section className={card}>
          <p className="text-[#5C4452] leading-relaxed text-lg">{t.overview}</p>
        </section>

        <section className={card}>
          <h2 className={h2}>{c.ui.highlights}</h2>
          <ul className="grid md:grid-cols-2 gap-3">
            {t.highlights.map((x) => (
              <li key={x} className="flex gap-2 text-[#5C4452]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                {x}
              </li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <h2 className={h2}>{c.ui.itinerary}</h2>
          <ol className="space-y-6">
            {t.itinerary.map((d) => (
              <li key={d.day} className="border-l-4 border-[#F05A28] pl-4">
                <h3 className="font-bold text-[#4A0E35]">
                  {c.ui.day} {d.day}: {d.title}
                </h3>
                <p className="mt-1 text-[#5C4452] leading-relaxed">{d.description}</p>
                {d.activities.length > 0 && (
                  <ul className="mt-2 list-disc pl-5 text-sm text-[#5C4452] space-y-1">
                    {d.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-xs font-bold text-[#735467]">
                  {c.ui.overnight}: {d.overnight}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid md:grid-cols-2 gap-6">
          <section className={card}>
            <h2 className={h2}>{c.ui.included}</h2>
            <ul className="space-y-2">
              {t.inclusions.map((x) => (
                <li key={x} className="flex gap-2 text-[#5C4452] text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
          </section>
          <section className={card}>
            <h2 className={h2}>{c.ui.notIncluded}</h2>
            <ul className="space-y-2">
              {t.exclusions.map((x) => (
                <li key={x} className="flex gap-2 text-[#5C4452] text-sm">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  {x}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-3xl bg-[#4A0E35] text-white p-8">
          <p className="font-bold text-lg">{c.ui.freeQuote}</p>
          <EnquiryCtas topic={t.title} labels={ctaLabels(c)} className="mt-4" />
        </section>

        <Faqs title={c.ui.faqTitle} faqs={t.faqs} />

        <section>
          <h2 className={h2}>{c.ui.otherToursTitle}</h2>
          <TourCards locale={locale} c={c} exclude={id} />
        </section>
      </div>
    </div>
  );
}
