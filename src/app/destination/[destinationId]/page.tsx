import type { Metadata } from 'next';
import { DestinationDetailPage } from '@/views/DestinationDetailPage';
import { DESTINATIONS_DATA } from '@/data/destinationsData';
import { DESTINATION_SEO, SITE_URL } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';

// Only ids defined in the data file exist; any other URL returns a real HTTP 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return DESTINATIONS_DATA.map((item) => ({ destinationId: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ destinationId: string }>;
}): Promise<Metadata> {
  const { destinationId } = await params;
  const item = DESTINATIONS_DATA.find((i) => i.id === destinationId);
  if (!item) return {};
  return buildMetadata({
    image: item.heroImage,
    ...(DESTINATION_SEO[item.id] ?? {
      title: `${item.name} Private Tours | Rangrez Holidays`,
      description: item.tagline,
      path: `/destination/${item.id}`,
    }),
  });
}

export default async function Page({ params }: { params: Promise<{ destinationId: string }> }) {
  const { destinationId } = await params;
  const item = DESTINATIONS_DATA.find((i) => i.id === destinationId);
  // TouristDestination for the place itself; the view adds BreadcrumbList and the FAQPage
  // that mirrors its visible questions. Attractions are the ones listed on the page.
  const destinationLd = item && {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    '@id': `${SITE_URL}/destination/${item.id}#destination`,
    name: item.name,
    description: item.overview,
    url: `${SITE_URL}/destination/${item.id}`,
    image: [item.heroImage, ...item.gallery].slice(0, 4),
    containedInPlace: { '@type': 'Country', name: 'India' },
    touristType: ['Private tour', 'Sightseeing'],
    includesAttraction: item.topAttractions.map((a) => ({
      '@type': 'TouristAttraction',
      name: a.name,
      description: a.description,
    })),
  };
  return (
    <>
      {destinationLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(destinationLd) }} />
      )}
      <DestinationDetailPage />
    </>
  );
}
