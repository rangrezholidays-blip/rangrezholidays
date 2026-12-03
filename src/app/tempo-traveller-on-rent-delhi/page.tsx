import type { Metadata } from 'next';
import { TEMPO_TRAVELLER_PAGE } from '@/data/taxiRoutesData';
import { PAGE_KEYWORDS } from '@/data/seoData';
import { buildMetadata } from '@/lib/metadata';
import { TaxiLandingView } from '@/views/TaxiRoutePage';

const PATH = '/tempo-traveller-on-rent-delhi';

export const metadata: Metadata = buildMetadata({
  title: TEMPO_TRAVELLER_PAGE.seoTitle,
  description: TEMPO_TRAVELLER_PAGE.metaDescription,
  path: PATH,
  image: TEMPO_TRAVELLER_PAGE.heroImage,
  keywords: PAGE_KEYWORDS.tempoTraveller,
});

export default function Page() {
  return (
    <TaxiLandingView
      page={{ ...TEMPO_TRAVELLER_PAGE, kind: 'service' }}
      path={PATH}
      trip="Tempo Traveller on rent in Delhi"
    />
  );
}
