"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from 'next-intl';

export default function CountryCard({ country, locale }) {
  const t = useTranslations('countryCard');
  const formatPopulation = (pop) => {
    if (pop >= 1000000) {
      return `${(pop / 1000000).toFixed(1)}M`;
    } else if (pop >= 1000) {
      return `${(pop / 1000).toFixed(1)}K`;
    }
    return pop.toLocaleString();
  };

  return (
    <Link
      href={`/${locale}/${encodeURIComponent(country.name.toLowerCase())}`}
      className="card-hover overflow-hidden group block"
      aria-label={`View details for ${country.name}`}
    >
      {/* Flag Image */}
      <div className="relative h-40 w-full overflow-hidden bg-primary-100">
        <Image
          src={country.flag}
          alt={`Flag of ${country.name}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Region Badge */}
        <div className="absolute top-3 right-3">
          <span className="bg-accent-100 bg-opacity-90 px-2 py-1 rounded text-xs font-medium text-accent-800">
            {country.region}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Country Name */}
        <h2 className="text-lg font-semibold text-primary-900 mb-3 line-clamp-1">
          {country.name}
        </h2>

        {/* Info Grid */}
        <div className="space-y-2 text-sm">
          {/* Capital */}
          <div className="flex items-center text-primary-600">
            <svg className="w-4 h-4 mr-2 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-medium">{t('capital')}:</span>
            <span className="ml-1 text-primary-700">{country.capital}</span>
          </div>

          {/* Population */}
          <div className="flex items-center text-primary-600">
            <svg className="w-4 h-4 mr-2 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-medium">{t('population')}:</span>
            <span className="ml-1 text-primary-700">{formatPopulation(country.population)}</span>
          </div>
        </div>

        {/* View Details Link */}
        <div className="mt-4 pt-3 border-t border-accent-200">
          <div className="flex items-center justify-between text-primary-600 font-medium text-sm">
            <span>{t('viewDetails')}</span>
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
