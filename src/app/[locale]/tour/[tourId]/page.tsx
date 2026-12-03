import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALE_CONTENT } from '@/data/i18n';
import { SITE_URL, LOCALE_KEYWORDS } from '@/data/seoData';
import { TOUR_PACKAGES } from '@/data/toursData';
import { buildMetadata } from '@/lib/metadata';
import {
  FOREIGN_LOCALES,
  LOCALE_LABELS,
  TRANSLATED_TOUR_IDS,
  hreflangAlternates,
  isForeignLocale,
  type TranslatedTourId,
} from '@/lib/i18n';
import { LocalizedTourView } from '@/views/LocalizedPages';

export const dynamicParams = false;

export function generateStaticParams() {
  return FOREIGN_LOCALES.flatMap((locale) => TRANSLATED_TOUR_IDS.map((tourId) => ({ locale, tourId })));
}

const isTranslated = (id: string): id is TranslatedTourId => (TRANSLATED_TOUR_IDS as readonly string[]).includes(id);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tourId: string }>;
}): Promise<Metadata> {
  const { locale, tourId } = await params;
  if (!isForeignLocale(locale) || !isTranslated(tourId)) return {};
  const t = LOCALE_CONTENT[locale].tours[tourId];
  return buildMetadata({
    title: t.seoTitle,
    description: t.metaDescription,
    path: `/${locale}/tour/${tourId}`,
    image: TOUR_PACKAGES.find((x) => x.id === tourId)?.heroImage,
    languages: hreflangAlternates(`/tour/${tourId}`, SITE_URL),
    ogLocale: LOCALE_LABELS[locale].og,
    keywords: LOCALE_KEYWORDS[locale].tours[tourId],
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string; tourId: string }> }) {
  const { locale, tourId } = await params;
  if (!isForeignLocale(locale) || !isTranslated(tourId)) notFound();
  return <LocalizedTourView locale={locale} c={LOCALE_CONTENT[locale]} id={tourId} />;
}
