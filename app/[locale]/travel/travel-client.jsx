"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { fetchCountriesForTravel } from "@/app/lib/data";
import {
  calculateDistance,
  kmToMiles,
  estimateFlightTime,
  formatDuration,
  calculateTimezoneDifference,
} from "@/app/lib/distance";

export default function TravelClient({ initialCountries, locale }) {
  const t = useTranslations("travel");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [travelData, setTravelData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCalculate = async () => {
    if (!origin || !destination) return;

    setLoading(true);
    setError(null);

    try {
      const countries = await fetchCountriesForTravel([origin, destination]);

      if (countries.length !== 2) {
        setError(t("errorLoading"));
        return;
      }

      const [originData, destinationData] = countries;

      // Calcular distancia
      const distance = calculateDistance(
        originData.latlng[0],
        originData.latlng[1],
        destinationData.latlng[0],
        destinationData.latlng[1]
      );

      // Calcular tiempo de vuelo
      const flightTimeHours = estimateFlightTime(distance);
      const flightDuration = formatDuration(flightTimeHours);

      // Calcular diferencia horaria
      const timeDiff = calculateTimezoneDifference(
        originData.timezone,
        destinationData.timezone
      );

      setTravelData({
        origin: originData,
        destination: destinationData,
        distance: {
          km: Math.round(distance),
          miles: Math.round(kmToMiles(distance)),
        },
        flightTime: flightDuration,
        timeDifference: timeDiff,
      });
    } catch (err) {
      setError(t("errorLoading"));
      console.error("Error calculating travel data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setOrigin("");
    setDestination("");
    setTravelData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            {t("title")}
          </h1>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Selectors */}
        <div className="card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Origin Selector */}
            <div>
              <label
                htmlFor="origin"
                className="block text-sm font-medium text-primary-700 mb-2"
              >
                {t("selectOrigin")}
              </label>
              <select
                id="origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="input-field cursor-pointer w-full"
              >
                <option value="">{t("selectOrigin")}</option>
                {initialCountries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Destination Selector */}
            <div>
              <label
                htmlFor="destination"
                className="block text-sm font-medium text-primary-700 mb-2"
              >
                {t("selectDestination")}
              </label>
              <select
                id="destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="input-field cursor-pointer w-full"
              >
                <option value="">{t("selectDestination")}</option>
                {initialCountries
                  .filter((country) => country !== origin)
                  .map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleCalculate}
              disabled={!origin || !destination || loading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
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
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  {t("calculate")}
                </>
              )}
            </button>

            {(origin || destination) && (
              <button onClick={handleClear} className="btn-secondary">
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                {t("clearSelection")}
              </button>
            )}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="card p-6 mb-8 bg-red-50 border-red-200">
            <div className="flex items-center text-red-800">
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
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {error}
            </div>
          </div>
        )}

        {/* Results */}
        {travelData && !loading && (
          <div className="space-y-6">
            {/* Main Distance Card */}
            <div className="card p-8 text-center bg-gradient-to-br from-accent-50 to-primary-50">
              <h2 className="text-2xl font-bold text-primary-900 mb-2">
                {t("distance")}
              </h2>
              <div className="flex items-center justify-center gap-8 mt-4">
                <div>
                  <div className="text-5xl font-bold text-accent-600">
                    {travelData.distance.km.toLocaleString()}
                  </div>
                  <div className="text-primary-600 mt-1">
                    {t("kilometers")}
                  </div>
                </div>
                <div className="text-2xl text-primary-400">≈</div>
                <div>
                  <div className="text-5xl font-bold text-accent-600">
                    {travelData.distance.miles.toLocaleString()}
                  </div>
                  <div className="text-primary-600 mt-1">{t("miles")}</div>
                </div>
              </div>
            </div>

            {/* Flight Time Card */}
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <svg
                  className="w-6 h-6 text-accent-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-primary-900">
                  {t("flightTime")}
                </h3>
              </div>
              <div className="text-3xl font-bold text-primary-900 mb-2">
                {travelData.flightTime.hours > 0 &&
                  `${travelData.flightTime.hours} ${t("hours")}`}
                {travelData.flightTime.hours > 0 &&
                  travelData.flightTime.minutes > 0 &&
                  " "}
                {travelData.flightTime.minutes > 0 &&
                  `${travelData.flightTime.minutes} ${t("minutes")}`}
              </div>
              <p className="text-sm text-primary-600">{t("directFlight")}</p>
              <p className="text-xs text-primary-500 mt-1">
                {t("averageSpeed")}
              </p>
            </div>

            {/* Countries Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Origin Card */}
              <div className="card p-6">
                <div className="text-sm font-medium text-primary-600 mb-3">
                  {t("from")}
                </div>
                <div className="flex items-center mb-4">
                  <div className="relative w-16 h-12 rounded overflow-hidden border-2 border-primary-200 mr-4">
                    <Image
                      src={travelData.origin.flag}
                      alt={`Flag of ${travelData.origin.name}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary-900">
                      {travelData.origin.name}
                    </h4>
                    <p className="text-sm text-primary-600">
                      {t("capital")}: {travelData.origin.capital}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-primary-200">
                  <div className="text-sm text-primary-600">
                    {t("timezone")}
                  </div>
                  <div className="text-base font-medium text-primary-900">
                    {travelData.origin.timezone}
                  </div>
                </div>
              </div>

              {/* Destination Card */}
              <div className="card p-6">
                <div className="text-sm font-medium text-primary-600 mb-3">
                  {t("to")}
                </div>
                <div className="flex items-center mb-4">
                  <div className="relative w-16 h-12 rounded overflow-hidden border-2 border-primary-200 mr-4">
                    <Image
                      src={travelData.destination.flag}
                      alt={`Flag of ${travelData.destination.name}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary-900">
                      {travelData.destination.name}
                    </h4>
                    <p className="text-sm text-primary-600">
                      {t("capital")}: {travelData.destination.capital}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-primary-200">
                  <div className="text-sm text-primary-600">
                    {t("timezone")}
                  </div>
                  <div className="text-base font-medium text-primary-900">
                    {travelData.destination.timezone}
                  </div>
                </div>
              </div>
            </div>

            {/* Time Difference */}
            {travelData.timeDifference > 0 && (
              <div className="card p-6 bg-primary-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <svg
                      className="w-6 h-6 text-accent-600 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-lg font-semibold text-primary-900">
                      {t("timezoneDifference")}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-accent-600">
                    {travelData.timeDifference}{" "}
                    {travelData.timeDifference === 1
                      ? t("hours").slice(0, -1)
                      : t("hours")}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {!travelData && !loading && !error && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">✈️</div>
            <h3 className="text-2xl font-semibold text-primary-900 mb-2">
              {t("selectCountries")}
            </h3>
            <p className="text-primary-600 max-w-md mx-auto">
              {t("selectCountriesDesc")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

