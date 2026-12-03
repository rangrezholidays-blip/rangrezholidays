import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALE_CONTENT } from '@/data/i18n';
import { SITE_URL, LOCALE_KEYWORDS } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';
import { FOREIGN_LOCALES, LOCALE_LABELS, hreflangAlternates, isForeignLocale } from '@/lib/i18n';
import { LocalizedHomeView } from '@/views/LocalizedPages';

// Only /de, /fr and /es exist; any other single-segment URL returns a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return FOREIGN_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isForeignLocale(locale)) return {};
  const h = LOCALE_CONTENT[locale].home;
  return buildMetadata({
    title: h.seoTitle,
    description: h.metaDescription,
    path: `/${locale}`,
    languages: hreflangAlternates('/', SITE_URL),
    ogLocale: LOCALE_LABELS[locale].og,
    keywords: LOCALE_KEYWORDS[locale].home,
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isForeignLocale(locale)) notFound();
  return <LocalizedHomeView locale={locale} c={LOCALE_CONTENT[locale]} />;
}
