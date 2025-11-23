"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";

export default function RandomCountryButton({ className = "" }) {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("random");
  const [loading, setLoading] = useState(false);

  const handleRandomCountry = async () => {
    setLoading(true);
    try {
      // Fetch random country directly from REST Countries API
      const response = await fetch("https://restcountries.com/v3.1/all?fields=name");
      const countries = await response.json();
      
      if (countries && countries.length > 0) {
        const randomIndex = Math.floor(Math.random() * countries.length);
        const randomCountry = countries[randomIndex].name.common;
        router.push(`/${locale}/${encodeURIComponent(randomCountry.toLowerCase())}`);
      }
    } catch (error) {
      console.error("Error getting random country:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleRandomCountry}
      disabled={loading}
      className={`inline-flex items-center justify-center px-6 py-3 bg-accent-600 text-white font-medium rounded-lg hover:bg-accent-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      aria-label={t("surpriseMe")}
    >
      {loading ? (
        <>
          <div className="loading-dots mr-2">
            <span></span>
            <span></span>
            <span></span>
          </div>
          {t("loading")}
        </>
      ) : (
        <>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          {t("surpriseMe")}
        </>
      )}
    </button>
  );
}
