"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslations } from 'next-intl';

export default function SelectCountry({ countries = [], locale }) {
  const router = useRouter();
  const t = useTranslations('countries');
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (event) => {
    const selectedCountry = event.target.value;
    if (selectedCountry && selectedCountry !== "0") {
      router.push(`/${locale}/${encodeURIComponent(selectedCountry.toLowerCase())}`);
    }
  };

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-2xl mx-auto">
      {countries.length === 0 ? (
        <div className="text-center p-8 card">
          <div className="text-4xl mb-3">🌍</div>
          <p className="text-gray-600">{t('selectCountry')}</p>
        </div>
      ) : (
        <div className="relative">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <select
              name="select"
              defaultValue="0"
              onChange={handleChange}
              className="w-full pl-12 pr-10 py-4 bg-white text-gray-900 border-2 border-amber-300 rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-amber-200 focus:border-amber-500 transition-all duration-200 cursor-pointer hover:border-amber-400 text-lg font-medium appearance-none"
              aria-label={t('selectCountry')}
            >
              <option value="0" className="text-gray-500">
                {t('selectCountry')}
              </option>
              {countries.map((country, index) => (
                <option key={index} value={country} className="py-2">
                  {country}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          
          {/* Helper text */}
          <p className="mt-3 text-sm text-gray-500 text-center">
            {t('countriesWorldwide', { count: countries.length })}
          </p>
        </div>
      )}
    </div>
  );
}
