import type { Metadata } from 'next';
import { ContactPage } from '@/views/ContactPage';
import { STATIC_SEO, SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata(STATIC_SEO.contact);

// The view emits the FAQPage that mirrors its visible questions; this adds the page and breadcrumb.
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
      ],
    },
    {
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact#page`,
      url: `${SITE_URL}/contact`,
      name: STATIC_SEO.contact.title,
      description: STATIC_SEO.contact.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ContactPage />
    </>
  );
}
