import { fetchCountriesFlags } from "../../lib/data";
import CountriesClient from "./countries-client";
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  
  return {
    title: t('allCountriesTitle'),
    description: t('allCountriesDescription'),
  };
}

export default async function CountriesPage({ params }) {
  const { locale } = await params;
  const countries = await fetchCountriesFlags();

  return <CountriesClient initialCountries={countries} locale={locale} />;
}

