import { fetchAllCountriesName } from "../../lib/data";
import CompareClient from "./compare-client";
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'compare' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      "country comparison",
      "compare countries",
      "country statistics",
      "population comparison",
      "area comparison",
      "currency comparison",
      "geography comparison",
      "world countries",
    ],
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: "website",
      url: `/${locale}/compare`,
    },
    alternates: {
      canonical: `/${locale}/compare`,
      languages: {
        'en': `/en/compare`,
        'es': `/es/compare`,
      },
    },
  };
}

export default async function ComparePage({ params }) {
  const { locale } = await params;
  const countries = await fetchAllCountriesName();

  return <CompareClient initialCountries={countries} locale={locale} />;
}
