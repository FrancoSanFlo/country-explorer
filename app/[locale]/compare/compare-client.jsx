"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import CountrySelector from "@/components/country-selector";
import ComparisonView from "@/components/comparison-view";
import { fetchCountriesForComparison } from "@/app/lib/data";

export default function CompareClient({ initialCountries, locale }) {
  const t = useTranslations("compare");
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCountries, setSelectedCountries] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load countries from URL parameters on mount
  useEffect(() => {
    const country1 = searchParams.get("country1");
    const country2 = searchParams.get("country2");

    if (country1 || country2) {
      const countries = [];
      if (country1) countries.push(country1);
      if (country2) countries.push(country2);
      setSelectedCountries(countries);
      loadComparisonData(countries);
    }
  }, [searchParams]);

  // Update URL when selected countries change
  const updateURL = (countries) => {
    const params = new URLSearchParams();
    countries.forEach((country, index) => {
      if (index < 2) {
        params.set(`country${index + 1}`, country);
      }
    });

    const newUrl = params.toString()
      ? `/${locale}/compare?${params.toString()}`
      : `/${locale}/compare`;

    router.replace(newUrl, { scroll: false });
  };

  const loadComparisonData = async (countries) => {
    if (countries.length === 0) {
      setComparisonData([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchCountriesForComparison(countries);
      setComparisonData(data);
    } catch (err) {
      setError(t("errorLoading"));
      console.error("Error loading comparison data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCountrySelect = (countryName) => {
    if (selectedCountries.includes(countryName)) {
      // Remove country if already selected
      const newSelection = selectedCountries.filter((c) => c !== countryName);
      setSelectedCountries(newSelection);
      updateURL(newSelection);
    } else if (selectedCountries.length < 2) {
      // Add country if not already selected and less than 2
      const newSelection = [...selectedCountries, countryName];
      setSelectedCountries(newSelection);
      updateURL(newSelection);
    }
  };

  const handleClearSelection = () => {
    setSelectedCountries([]);
    setComparisonData([]);
    updateURL([]);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            {t("title")}
          </h1>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Country Selectors */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 items-stretch justify-center max-w-2xl mx-auto lg:flex-row lg:gap-6">
            {/* First Country Selector */}
            <div className="w-full lg:flex-1">
              <label className="block text-sm font-medium text-primary-700 mb-2">
                {t("selectFirst")}
              </label>
              <CountrySelector
                countries={initialCountries}
                selectedCountries={selectedCountries}
                onCountrySelect={handleCountrySelect}
                placeholder={t("selectFirst")}
                disabled={selectedCountries.length >= 2}
              />
            </div>

            {/* VS Badge - Centered on mobile, between selectors on desktop */}
            {selectedCountries.length >= 1 && (
              <div className="flex items-center justify-center lg:items-end lg:pb-2">
                <span className="text-primary-600 font-bold text-lg px-6 py-2 bg-primary-50 rounded-lg border-2 border-primary-200">
                  {t("vs")}
                </span>
              </div>
            )}

            {/* Second Country Selector */}
            <div className="w-full lg:flex-1">
              <label className="block text-sm font-medium text-primary-700 mb-2">
                {t("selectSecond")}
              </label>
              <CountrySelector
                countries={initialCountries}
                selectedCountries={selectedCountries}
                onCountrySelect={handleCountrySelect}
                placeholder={t("selectSecond")}
                disabled={selectedCountries.length >= 2}
              />
            </div>
          </div>

          {/* Clear Button */}
          {selectedCountries.length > 0 && (
            <div className="flex justify-center items-center mt-6">
              <button
                onClick={handleClearSelection}
                className="btn-primary text-sm w-full sm:w-auto"
              >
                <svg
                  className="w-4 h-4 mr-2 inline"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                {t("clearSelection")}
              </button>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center">
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <p className="text-primary-600 mt-4">{t("loading")}</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <div className="text-red-600 mb-4">
              <svg
                className="w-12 h-12 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-primary-600">{error}</p>
          </div>
        )}

        {/* Comparison View */}
        {comparisonData.length === 2 && !loading && !error && (
          <div id="comparison" className="scroll-mt-8">
            <ComparisonView countries={comparisonData} locale={locale} />
          </div>
        )}

        {/* Empty State */}
        {selectedCountries.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-primary-400 mb-6">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-primary-900 mb-2">
              {t("selectCountries")}
            </h3>
            <p className="text-primary-600 max-w-md mx-auto">
              {t("selectCountriesDesc")}
            </p>
          </div>
        )}

        {/* Single Selection State */}
        {selectedCountries.length === 1 && !loading && (
          <div className="text-center py-12">
            <div className="text-primary-400 mb-6">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-primary-900 mb-2">
              {t("selectAnother")}
            </h3>
            <p className="text-primary-600 max-w-md mx-auto">
              {t("selectAnotherDesc")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
