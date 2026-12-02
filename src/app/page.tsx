import type { Metadata } from 'next';
import { HomePage } from '@/views/HomePage';
import { STATIC_SEO } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';
import { hreflangAlternates } from '@/lib/i18n';
import { SITE_URL } from '@/data/seoData';
import schemaOrg from '@/data/schemaOrg.json';

const homeFaqLd = schemaOrg.find((s) => s['@type'] === 'FAQPage');

export const metadata: Metadata = buildMetadata({ ...STATIC_SEO.home, languages: hreflangAlternates('/', SITE_URL) });

export default function Page() {
  return (
    <>
      {homeFaqLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqLd) }} />
      )}
      <HomePage />
    </>
  );
}
