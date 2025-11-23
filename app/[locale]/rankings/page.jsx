import { fetchCountriesForRankings } from "../../lib/data";
import RankingsClient from "./rankings-client";
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'rankings' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      "country rankings",
      "largest countries",
      "most populated countries",
      "population density",
      "world statistics",
      "country comparison",
      "geography statistics",
    ],
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: "website",
      url: `/${locale}/rankings`,
    },
    alternates: {
      canonical: `/${locale}/rankings`,
      languages: {
        'en': `/en/rankings`,
        'es': `/es/rankings`,
      },
    },
  };
}

export default async function RankingsPage({ params }) {
  const { locale } = await params;
  const countries = await fetchCountriesForRankings();

  return <RankingsClient countries={countries} locale={locale} />;
}

