/**
 * Multi-language support (phase 1): German, French and Spanish landing pages plus translated
 * versions of the main international tours. English stays the default at the site root.
 */
export const LOCALES = ['en', 'de', 'fr', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export type ForeignLocale = Exclude<Locale, 'en'>;
export const FOREIGN_LOCALES: ForeignLocale[] = ['de', 'fr', 'es'];

export const LOCALE_LABELS: Record<Locale, { short: string; name: string; hreflang: string; og: string }> = {
  en: { short: 'EN', name: 'English', hreflang: 'en', og: 'en_IN' },
  de: { short: 'DE', name: 'Deutsch', hreflang: 'de', og: 'de_DE' },
  fr: { short: 'FR', name: 'Français', hreflang: 'fr', og: 'fr_FR' },
  es: { short: 'ES', name: 'Español', hreflang: 'es', og: 'es_ES' },
};

/** Tours that have a translated page in every foreign locale at /{locale}/tour/{id}. */
export const TRANSLATED_TOUR_IDS = [
  'golden-triangle-classic',
  'rajasthan-royal-heritage',
  'same-day-agra-taj-mahal',
  'same-day-delhi-heritage',
  'haridwar-rishikesh-spiritual',
  'himachal-shimla-manali-delight',
] as const;
export type TranslatedTourId = (typeof TRANSLATED_TOUR_IDS)[number];

export const isForeignLocale = (x: string): x is ForeignLocale => (FOREIGN_LOCALES as string[]).includes(x);

/** Splits a pathname into its locale and the English-equivalent path. */
export function parseLocalePath(pathname: string): { locale: Locale; basePath: string } {
  const seg = pathname.split('/')[1] ?? '';
  if (isForeignLocale(seg)) {
    const rest = pathname.slice(seg.length + 1) || '/';
    return { locale: seg, basePath: rest };
  }
  return { locale: 'en', basePath: pathname || '/' };
}

/** The base (English) paths that exist in every language. */
function isTranslatedBasePath(basePath: string): boolean {
  if (basePath === '/' || basePath === '') return true;
  const m = basePath.match(/^\/tour\/([^/]+)\/?$/);
  return Boolean(m && (TRANSLATED_TOUR_IDS as readonly string[]).includes(m[1]));
}

/** Where the language switcher should send someone: the same page in that language, else that language's home. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const { basePath } = parseLocalePath(pathname);
  const path = isTranslatedBasePath(basePath) ? basePath : '/';
  if (target === 'en') return path;
  return path === '/' ? `/${target}` : `/${target}${path}`;
}

/** hreflang map for a base path that exists in every language (used in page metadata). */
export function hreflangAlternates(basePath: string, siteUrl: string): Record<string, string> {
  const clean = basePath === '/' ? '' : basePath;
  const out: Record<string, string> = {};
  for (const l of LOCALES) {
    out[LOCALE_LABELS[l].hreflang] = l === 'en' ? `${siteUrl}${clean || '/'}` : `${siteUrl}/${l}${clean}`;
  }
  out['x-default'] = `${siteUrl}${clean || '/'}`;
  return out;
}
