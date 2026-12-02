import type { Metadata } from 'next';
import { canonicalUrl, type SeoEntry } from '../data/seoData';
import { SITE_NAME, OG_IMAGE, OG_IMAGE_ALT } from './site';

/** Builds per-page <title>, description, canonical, Open Graph and Twitter tags. */
export function buildMetadata(
  entry: SeoEntry & { image?: string; languages?: Record<string, string>; ogLocale?: string },
): Metadata {
  const url = canonicalUrl(entry.path);
  const image = entry.image ?? OG_IMAGE;
  const imageAlt = entry.image ? entry.title : OG_IMAGE_ALT;
  return {
    title: entry.title,
    description: entry.description,
    alternates: entry.languages ? { canonical: url, languages: entry.languages } : { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      locale: entry.ogLocale ?? 'en_IN',
      title: entry.title,
      description: entry.description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@rangrezholidays',
      creator: '@rangrezholidays',
      title: entry.title,
      description: entry.description,
      images: [image],
    },
  };
}
