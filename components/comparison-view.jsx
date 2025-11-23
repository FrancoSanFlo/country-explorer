"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function ComparisonView({ countries, locale }) {
  const t = useTranslations("compare");

  if (!countries || countries.length !== 2) return null;

  const [country1, country2] = countries;

  const formatNumber = (num) => {
    return num?.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US') || "N/A";
  };

  const formatCurrency = (currencies) => {
    if (!currencies || currencies.length === 0) return "N/A";
    return currencies.map(curr => `${curr.name} (${curr.symbol})`).join(", ");
  };

  const ComparisonRow = ({ label, value1, value2, rawValue1, rawValue2, highlightWinner = false }) => {
    let winner = null;

    if (highlightWinner && typeof rawValue1 === 'number' && typeof rawValue2 === 'number') {
      if (rawValue1 > rawValue2) winner = 'left';
      else if (rawValue2 > rawValue1) winner = 'right';
    }

    return (
      <div className="flex items-center py-4 border-b border-primary-100 last:border-b-0">
        <div className={`w-1/3 pr-4 text-right ${winner === 'left' ? 'bg-accent-50 rounded-lg py-2 px-2' : ''}`}>
          <span className={`font-semibold ${winner === 'left' ? 'text-accent-800' : 'text-primary-900'}`}>
            {value1}
          </span>
        </div>
        <div className="w-1/3 px-4 text-center">
          <span className="font-medium text-primary-700">{label}</span>
        </div>
        <div className={`w-1/3 pl-4 text-left ${winner === 'right' ? 'bg-accent-50 rounded-lg py-2 px-2' : ''}`}>
          <span className={`font-semibold ${winner === 'right' ? 'text-accent-800' : 'text-primary-900'}`}>
            {value2}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="card p-8">
      <h2 className="text-2xl font-bold text-primary-900 mb-8 text-center">
        {t("comparisonTitle", { country1: country1.name, country2: country2.name })}
      </h2>

      {/* Country Headers */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <h3 className="font-bold text-primary-900 text-lg mb-3">{country1.name}</h3>
          <div className="relative w-24 h-16 mx-auto rounded-lg overflow-hidden border border-primary-200 shadow-sm">
            <Image
              src={country1.flag}
              alt={`Flag of ${country1.name}`}
              fill
              className="object-cover"
              sizes="96px"
            />
          </div>
        </div>

        <div className="flex items-center justify-center">
          <span className="text-primary-600 font-medium px-4 py-2 bg-primary-50 rounded-lg">
            {t("vs")}
          </span>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-primary-900 text-lg mb-3">{country2.name}</h3>
          <div className="relative w-24 h-16 mx-auto rounded-lg overflow-hidden border border-primary-200 shadow-sm">
            <Image
              src={country2.flag}
              alt={`Flag of ${country2.name}`}
              fill
              className="object-cover"
              sizes="96px"
            />
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="space-y-0">
        {/* Basic Information */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-primary-900 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t("basicInfo")}
          </h4>

          <ComparisonRow
            label={t("capital")}
            value1={country1.capital}
            value2={country2.capital}
          />

          <ComparisonRow
            label={t("region")}
            value1={`${country1.region}${country1.subregion ? ` - ${country1.subregion}` : ""}`}
            value2={`${country2.region}${country2.subregion ? ` - ${country2.subregion}` : ""}`}
          />

          <ComparisonRow
            label={t("continent")}
            value1={country1.continents}
            value2={country2.continents}
          />
        </div>

        {/* Statistics */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-primary-900 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            {t("statistics")}
          </h4>

          <ComparisonRow
            label={t("population")}
            value1={formatNumber(country1.population)}
            value2={formatNumber(country2.population)}
            rawValue1={country1.population}
            rawValue2={country2.population}
            highlightWinner={true}
          />

          <ComparisonRow
            label={t("area")}
            value1={country1.area ? `${formatNumber(country1.area)} km²` : "N/A"}
            value2={country2.area ? `${formatNumber(country2.area)} km²` : "N/A"}
            rawValue1={country1.area}
            rawValue2={country2.area}
            highlightWinner={true}
          />

          <ComparisonRow
            label={t("populationDensity")}
            value1={country1.area && country1.population ? `${formatNumber(Math.round(country1.population / country1.area))} hab/km²` : "N/A"}
            value2={country2.area && country2.population ? `${formatNumber(Math.round(country2.population / country2.area))} hab/km²` : "N/A"}
            rawValue1={country1.area && country1.population ? Math.round(country1.population / country1.area) : null}
            rawValue2={country2.area && country2.population ? Math.round(country2.population / country2.area) : null}
            highlightWinner={true}
          />
        </div>

        {/* Economy */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-primary-900 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t("economy")}
          </h4>

          <ComparisonRow
            label={t("currencies")}
            value1={formatCurrency(country1.currencies)}
            value2={formatCurrency(country2.currencies)}
          />
        </div>

        {/* Languages */}
        <div>
          <h4 className="text-lg font-semibold text-primary-900 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
            {t("languages")}
          </h4>

          <ComparisonRow
            label={t("officialLanguages")}
            value1={country1.languages.length > 0 ? country1.languages.join(", ") : "N/A"}
            value2={country2.languages.length > 0 ? country2.languages.join(", ") : "N/A"}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 p-4 bg-accent-50 rounded-lg">
        <div className="flex items-center justify-center space-x-2 text-sm text-accent-800">
          <div className="w-3 h-3 bg-accent-200 rounded"></div>
          <span className="font-medium">{t("higherValue")}</span>
        </div>
      </div>
    </div>
  );
}
