"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import CountryCard from "@/components/countryCard";
import Pagination from "@/components/pagination";
import { useTranslations } from "next-intl";

const PER_PAGE = 24;

export default function CountriesClient({ initialCountries, locale }) {
  const t = useTranslations("countries");
  const [currentPage, setCurrentPage] = useState(1);
  const [countries, setCountries] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const REGIONS = [
    { value: "All", label: t("all") },
    { value: "Africa", label: t("africa") },
    { value: "Americas", label: t("americas") },
    { value: "Asia", label: t("asia") },
    { value: "Europe", label: t("europe") },
    { value: "Oceania", label: t("oceania") },
  ];

  // Extract unique languages
  const availableLanguages = useMemo(() => {
    const languagesSet = new Set();
    initialCountries.forEach((country) => {
      country.languages?.forEach((lang) => languagesSet.add(lang));
    });
    return ["All", ...Array.from(languagesSet).sort()];
  }, [initialCountries]);

  // Filter countries by region, language, and search query
  const filteredCountries = useMemo(() => {
    let filtered = initialCountries;

    // Filter by region
    if (selectedRegion !== "All") {
      filtered = filtered.filter(
        (country) => country.region === selectedRegion
      );
    }

    // Filter by language
    if (selectedLanguage !== "All") {
      filtered = filtered.filter((country) =>
        country.languages?.includes(selectedLanguage)
      );
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (country) =>
          country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          country.capital.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [initialCountries, selectedRegion, selectedLanguage, searchQuery]);

  // Paginate filtered countries
  useEffect(() => {
    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;
    setCountries(filteredCountries.slice(start, end));
  }, [currentPage, filteredCountries]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedRegion, selectedLanguage, searchQuery]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">{t("title")}</h1>
          <p className="text-lg text-primary-600 mt-4">
            {t("subtitle", { count: filteredCountries.length })}
          </p>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Search */}
            <div>
              <label
                htmlFor="search"
                className="block text-sm font-medium text-primary-700 mb-2"
              >
                {t("searchLabel")}
              </label>
              <input
                id="search"
                type="text"
                placeholder={t("searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field"
              />
            </div>

            {/* Region Filter */}
            <div>
              <label
                htmlFor="region"
                className="block text-sm font-medium text-primary-700 mb-2"
              >
                {t("filterLabel")}
              </label>
              <select
                id="region"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="input-field cursor-pointer"
              >
                {REGIONS.map((region) => (
                  <option key={region.value} value={region.value}>
                    {region.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Filter */}
            <div>
              <label
                htmlFor="language"
                className="block text-sm font-medium text-primary-700 mb-2"
              >
                {t("filterLanguageLabel")}
              </label>
              <select
                id="language"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="input-field cursor-pointer"
              >
                {availableLanguages.map((language) => (
                  <option key={language} value={language}>
                    {language === "All" ? t("all") : language}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedRegion !== "All" ||
            selectedLanguage !== "All" ||
            searchQuery) && (
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-sm font-medium text-primary-600">
                {t("activeFilters")}
              </span>
              {selectedRegion !== "All" && (
                <button
                  onClick={() => setSelectedRegion("All")}
                  className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors"
                >
                  {REGIONS.find((r) => r.value === selectedRegion)?.label}
                  <svg
                    className="w-4 h-4 ml-1"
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
                </button>
              )}
              {selectedLanguage !== "All" && (
                <button
                  onClick={() => setSelectedLanguage("All")}
                  className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors"
                >
                  🗣️ {selectedLanguage}
                  <svg
                    className="w-4 h-4 ml-1"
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
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors"
                >
                  &quot;{searchQuery}&quot;
                  <svg
                    className="w-4 h-4 ml-1"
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
                </button>
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="mb-6 text-center">
          <p className="text-primary-600 text-sm">
            {t("showing", {
              current: countries.length,
              total: filteredCountries.length,
            })}
          </p>
        </div>

        {/* Countries Grid */}
        {countries.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
              {countries.map((country) => (
                <CountryCard
                  key={country.name}
                  country={country}
                  locale={locale}
                />
              ))}
            </div>

            {/* Pagination */}
            {filteredCountries.length > PER_PAGE && (
              <Pagination
                currentPage={currentPage}
                allCountries={filteredCountries}
                setCurrentPage={setCurrentPage}
                perPage={PER_PAGE}
                locale={locale}
              />
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-primary-900 mb-2">
              {t("noCountriesFound")}
            </h3>
            <p className="text-primary-600 mb-6">{t("tryAdjusting")}</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedRegion("All");
                setSelectedLanguage("All");
              }}
              className="btn-primary"
            >
              {t("clearFilters")}
            </button>
          </div>
        )}

        {/* Back to Home */}
        <div className="flex justify-center mt-12">
          <Link href={`/${locale}`} className="btn-secondary">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            {t("backToHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}
