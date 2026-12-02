import type { Metadata } from 'next';
import { HomePage } from '@/views/HomePage';
import { STATIC_SEO, SITE_URL } from '@/data/seoData';
import { HOME_FAQ } from '@/data/homeContent';
import { buildMetadata } from '@/lib/metadata';
import { hreflangAlternates } from '@/lib/i18n';

export const metadata: Metadata = buildMetadata({ ...STATIC_SEO.home, languages: hreflangAlternates('/', SITE_URL) });

// Mirrors the questions shown on the page, word for word.
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <HomePage />
    </>
  );
}
