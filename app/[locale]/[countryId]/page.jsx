import { notFound } from "next/navigation";
import { fetchCountryDetails, fetchCountryNamesByCodes } from "../../lib/data";
import CountryInfo from "@/components/countryInfo";
import CountryMap from "@/components/countryMap";
import Link from "next/link";
import { getTranslations } from 'next-intl/server';

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Revalidate every hour

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const { locale, countryId } = await params;
  const t = await getTranslations({ locale, namespace: 'countryDetails' });
  
  // Decode the country name for API search
  const countryName = decodeURIComponent(countryId);
  
  const countryData = await fetchCountryDetails(countryName);
  
  if (!countryData || countryData.length === 0) {
    return {
      title: t('notAvailable'),
    };
  }

  const country = countryData[0];
  
  return {
    title: `${country.name.common} - Country Explorer`,
    description: `${country.name.common}: ${t('capital')} ${country.capital?.[0] || t('notAvailable')}, ${t('population')} ${country.population?.toLocaleString() || t('notAvailable')}`,
    keywords: [
      country.name.common,
      country.capital?.[0],
      country.region,
      country.subregion,
      "country information",
      "geography",
      "world countries",
    ],
    openGraph: {
      title: `${country.name.common} - Country Explorer`,
      description: `${country.name.common} - ${t('countryInformation')}`,
      images: [
        {
          url: country.flags.png,
          width: 800,
          height: 600,
          alt: `Flag of ${country.name.common}`,
        },
      ],
    },
    alternates: {
      canonical: `/${locale}/${countryId}`,
      languages: {
        'en': `/en/${countryId}`,
        'es': `/es/${countryId}`,
      },
    },
  };
}

export default async function CountryDetails({ params }) {
  const { locale, countryId } = await params;
  const t = await getTranslations({ locale, namespace: 'countryDetails' });
  
  // Decode the country name for API search
  const countryName = decodeURIComponent(countryId);
  
  const countryData = await fetchCountryDetails(countryName);

  if (!countryData || countryData.length === 0) {
    notFound();
  }

  const country = countryData[0];

  // OBTENER NOMBRES DE FRONTERAS (Necesario para el link y el tooltip)
  let borderCountries = [];
  if (country.borders && country.borders.length > 0) {
    borderCountries = await fetchCountryNamesByCodes(country.borders);
  }

  // Datos estructurados Schema.org
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Country',
    name: country.name.common,
    image: country.flags.png,
    description: `${country.name.official}. Capital: ${country.capital?.[0]}`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: country.cca2
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: country.latlng?.[0],
      longitude: country.latlng?.[1]
    },
    containsPlace: {
      '@type': 'City',
      name: country.capital?.[0]
    }
  };

  return (
    <>
      {/* Script de Datos Estructurados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href={`/${locale}/countries`}
            className="inline-flex items-center text-primary-700 hover:text-primary-900 font-medium transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t('backToCountries')}
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            {country.name.common}
          </h1>
          <p className="text-lg text-primary-600">
            {country.name.official}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Country Information */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-primary-900 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {t('countryInformation')}
            </h2>
            <CountryInfo countryData={countryData} locale={locale} />
          </div>

          {/* Map */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-primary-900 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              {t('locationMap')}
            </h2>
            <CountryMap countryData={country} />
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* Continent */}
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">🌍</div>
            <h3 className="text-sm font-medium text-primary-600 mb-1">{t('continentLabel')}</h3>
            <p className="text-base font-semibold text-primary-900">
              {country.continents?.[0] || t('notAvailable')}
            </p>
          </div>

          {/* Region */}
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">📍</div>
            <h3 className="text-sm font-medium text-primary-600 mb-1">{t('regionLabel')}</h3>
            <p className="text-base font-semibold text-primary-900">{country.region}</p>
            {country.subregion && (
              <p className="text-sm text-primary-500 mt-1">{country.subregion}</p>
            )}
          </div>

          {/* Timezone */}
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">🕐</div>
            <h3 className="text-sm font-medium text-primary-600 mb-1">{t('timezoneLabel')}</h3>
            <p className="text-base font-semibold text-primary-900">
              {country.timezones?.[0] || t('notAvailable')}
            </p>
          </div>
        </div>

        {/* Neighboring Countries */}
        {borderCountries.length > 0 && (
          <div className="card p-6 mt-8">
            <h2 className="text-xl font-semibold text-primary-900 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {t('neighboringCountries')}
            </h2>
            <div className="flex flex-wrap gap-3">
              {borderCountries.map((border) => (
                <Link
                  key={border.code}
                  href={`/${locale}/${encodeURIComponent(border.name.toLowerCase())}`}
                  title={border.name}
                  className="px-3 py-1.5 bg-primary-100 text-primary-700 hover:bg-primary-200 hover:text-primary-900 hover:scale-105 transform transition-all duration-200 rounded-md font-medium border border-primary-200 cursor-pointer"
                >
                  {border.code}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link href={`/${locale}/countries`} className="btn-primary">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t('exploreMore')}
          </Link>

          <Link href={`/${locale}`} className="btn-secondary">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {t('backToHome')}
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}

