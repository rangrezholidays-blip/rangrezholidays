import type { Metadata } from 'next';
import { DestinationsPage } from '@/views/DestinationsPage';
import { STATIC_SEO, SITE_URL } from '@/data/seoData';
import { DESTINATIONS_DATA } from '@/data/destinationsData';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata(STATIC_SEO.destinations);

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${SITE_URL}/destinations` },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'North India destinations for private tours from Delhi',
      numberOfItems: DESTINATIONS_DATA.length,
      itemListElement: DESTINATIONS_DATA.map((d, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'TouristDestination',
          name: d.name,
          url: `${SITE_URL}/destination/${d.id}`,
          image: d.heroImage,
          description: d.tagline,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <DestinationsPage />
    </>
  );
}
