import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TAXI_ROUTES, getTaxiRoute } from '@/data/taxiRoutesData';
import { TAXI_ROUTE_KEYWORDS } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';
import { TaxiLandingView } from '@/views/TaxiRoutePage';

// Only routes defined in the data file exist; any other URL returns a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return TAXI_ROUTES.map((r) => ({ routeId: r.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ routeId: string }>;
}): Promise<Metadata> {
  const { routeId } = await params;
  const route = getTaxiRoute(routeId);
  if (!route) return {};
  return buildMetadata({
    title: route.seoTitle,
    description: route.metaDescription,
    path: `/taxi/${route.id}`,
    image: route.heroImage,
    keywords: TAXI_ROUTE_KEYWORDS[route.id],
  });
}

export default async function Page({ params }: { params: Promise<{ routeId: string }> }) {
  const { routeId } = await params;
  const route = getTaxiRoute(routeId);
  if (!route) notFound();
  return <TaxiLandingView page={{ ...route, kind: 'route' }} path={`/taxi/${route.id}`} />;
}
