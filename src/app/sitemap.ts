import { OFFERS } from '@/data/offersData';
import fs from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/seoData';
import { TOUR_PACKAGES } from '@/data/toursData';
import { DESTINATIONS_DATA } from '@/data/destinationsData';
import { TRAVEL_STYLES_DATA } from '@/data/travelStylesData';
import { TAXI_ROUTES } from '@/data/taxiRoutesData';
import { FOREIGN_LOCALES, TRANSLATED_TOUR_IDS } from '@/lib/i18n';

// Date the page templates/data were last meaningfully changed. Bump it when you edit
// tours, destinations, travel styles or taxi routes. (Google ignores priority and
// changefreq, so they are not emitted.)
const CONTENT_UPDATED = new Date('2026-12-02');

type Entry = MetadataRoute.Sitemap[number];

// Blog posts are standalone HTML files in public/blog. Read them at build time so a new
// post appears in the sitemap automatically. The date comes from each file's
// <meta property="og:updated_time"> tag.
function blogEntries(): Entry[] {
  const dir = path.join(process.cwd(), 'public', 'blog');
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
  } catch {
    return [];
  }
  return files.map((file) => {
    const slug = file.replace(/\.html$/, '');
    const html = fs.readFileSync(path.join(dir, file), 'utf8');
    const match = html.match(/property="og:updated_time" content="([^"]+)"/);
    return {
      url: slug === 'index' ? `${SITE_URL}/blog` : `${SITE_URL}/blog/${slug}`,
      lastModified: match ? new Date(match[1]) : CONTENT_UPDATED,
    };
  });
}

// Generated from the same data files that build the pages, so the sitemap
// can never list a URL that does not exist (or miss one that does).
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (p: string): Entry => ({
    url: `${SITE_URL}${p === '/' ? '' : p}`,
    lastModified: CONTENT_UPDATED,
  });

  return [
    page('/'),
    page('/tours'),
    page('/taxi'),
    page('/tempo-traveller-on-rent-delhi'),
    page('/destinations'),
    page('/travel-styles'),
    page('/reviews'),
    page('/contact'),
    page('/offers'),
    page('/india-tours-from-uk'),
    page('/golden-triangle-tour-packages'),
    ...OFFERS.map((o) => page(`/offers/${o.id}`)),
    ...TOUR_PACKAGES.map((t) => page(`/tour/${t.id}`)),
    ...DESTINATIONS_DATA.map((d) => page(`/destination/${d.id}`)),
    ...TRAVEL_STYLES_DATA.map((s) => page(`/travel-style/${s.id}`)),
    ...TAXI_ROUTES.map((r) => page(`/taxi/${r.id}`)),
    // German, French and Spanish pages (hreflang alternates are declared in each page's metadata).
    ...FOREIGN_LOCALES.flatMap((l) => [page(`/${l}`), ...TRANSLATED_TOUR_IDS.map((id) => page(`/${l}/tour/${id}`))]),
    ...blogEntries(),
  ];
}
