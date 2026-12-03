import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ToursPage } from '@/views/ToursPage';
import { STATIC_SEO, SITE_URL } from '@/data/seoData';
import { TOUR_PACKAGES } from '@/data/toursData';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata(STATIC_SEO.tours);

// Breadcrumb plus the list of tour pages shown on this page (no prices or offers).
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'India Tour Packages', item: `${SITE_URL}/tours` },
      ],
    },
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/tours#page`,
      url: `${SITE_URL}/tours`,
      name: STATIC_SEO.tours.title,
      description: STATIC_SEO.tours.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Private India tour packages from Delhi',
        numberOfItems: TOUR_PACKAGES.length,
        itemListElement: TOUR_PACKAGES.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE_URL}/tour/${t.id}`,
          name: t.title,
        })),
      },
    },
  ],
};

// ToursPage reads ?category= via useSearchParams, which requires a Suspense boundary.
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Suspense fallback={null}>
        <ToursPage />
      </Suspense>
    </>
  );
}
