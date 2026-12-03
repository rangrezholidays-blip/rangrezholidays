import type { Metadata } from 'next';
import { TaxiPage } from '@/views/TaxiPage';
import { STATIC_SEO, SITE_URL } from '@/data/seoData';
import { TAXI_ROUTES } from '@/data/taxiRoutesData';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata(STATIC_SEO.taxi);

// The view emits the FAQPage that mirrors its visible questions; this adds the service and breadcrumb.
const url = `${SITE_URL}/taxi`;
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Taxi Service', item: url },
      ],
    },
    {
      '@type': 'TaxiService',
      '@id': `${url}#service`,
      name: 'Taxi service in Delhi and outstation cabs with driver',
      description: STATIC_SEO.taxi.description,
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Delhi' },
        ...TAXI_ROUTES.map((r) => ({ '@type': 'City', name: r.to })),
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Outstation taxi routes from Delhi',
      itemListElement: TAXI_ROUTES.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/taxi/${r.id}`,
        name: `${r.from} to ${r.to} taxi`,
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <TaxiPage />
    </>
  );
}
