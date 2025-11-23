"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CountryCard({ country }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/${encodeURIComponent(country.name.toLowerCase())}`);
  };

  const formatPopulation = (pop) => {
    if (pop >= 1000000) {
      return `${(pop / 1000000).toFixed(1)}M`;
    } else if (pop >= 1000) {
      return `${(pop / 1000).toFixed(1)}K`;
    }
    return pop.toLocaleString();
  };

  return (
    <div 
      className="card-hover overflow-hidden group"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`View details for ${country.name}`}
    >
      {/* Flag Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <Image
          src={country.flag}
          alt={`Flag of ${country.name}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        
        {/* Region Badge */}
        <div className="absolute top-3 right-3">
          <span className="glass-effect px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-lg">
            {country.region}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Country Name */}
        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-1">
          {country.name}
        </h2>

        {/* Info Grid */}
        <div className="space-y-2 text-sm">
          {/* Capital */}
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-medium">Capital:</span>
            <span className="ml-1 text-gray-700">{country.capital}</span>
          </div>

          {/* Population */}
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-medium">Population:</span>
            <span className="ml-1 text-gray-700">{formatPopulation(country.population)}</span>
          </div>
        </div>

        {/* View Details Button */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-indigo-600 font-semibold group-hover:text-indigo-700">
            <span>View Details</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
