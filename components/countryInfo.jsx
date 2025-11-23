"use client";

import Image from "next/image";
import { useTranslations } from 'next-intl';

export default function CountryInfo({ countryData, locale }) {
  const t = useTranslations('countryDetails');
  if (!countryData || countryData.length === 0) {
    return <p className="text-gray-600">{t('notAvailable')}</p>;
  }

  const country = countryData[0];

  const formatNumber = (num) => {
    return num?.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US') || t('notAvailable');
  };

  return (
    <div className="space-y-6">
      {/* Flag */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-lg border-4 border-white">
        <Image
          src={country.flags.svg || country.flags.png}
          alt={`Flag of ${country.name.common}`}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Basic Info */}
      <div className="space-y-4">
        <InfoRow
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
          label={t('capital')}
          value={country.capital?.[0] || t('notAvailable')}
          color="amber"
        />

        <InfoRow
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
          label={t('population')}
          value={formatNumber(country.population)}
          color="orange"
        />

        <InfoRow
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          }
          label={t('area')}
          value={country.area ? `${formatNumber(country.area)} km²` : t('notAvailable')}
          color="yellow"
        />

        <InfoRow
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          label={t('region')}
          value={`${country.region}${country.subregion ? ` - ${country.subregion}` : ""}`}
          color="blue"
        />
      </div>

      {/* Currencies */}
      {country.currencies && Object.keys(country.currencies).length > 0 && (
        <div className="pt-6 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t('currencies')}
          </h3>
          <div className="space-y-3">
            {Object.entries(country.currencies).map(([code, { name, symbol }]) => (
              <div key={code} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{name}</p>
                    <p className="text-sm text-gray-600">{t('currencyCode')}: {code}</p>
                  </div>
                  <div className="text-2xl font-bold text-green-600">{symbol}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {country.languages && Object.keys(country.languages).length > 0 && (
        <div className="pt-6 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
            {t('languages')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {Object.values(country.languages).map((language, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 rounded-full text-sm font-semibold border border-amber-200"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ icon, label, value, color }) {
  const colorClasses = {
    amber: "text-amber-600 bg-amber-50",
    orange: "text-orange-600 bg-orange-50",
    yellow: "text-yellow-600 bg-yellow-50",
    blue: "text-blue-600 bg-blue-50",
  };

  return (
    <div className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
        {icon}
      </div>
      <div className="ml-4 flex-1">
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <p className="text-lg font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
