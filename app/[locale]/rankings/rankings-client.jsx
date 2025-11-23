"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function RankingsClient({ countries, locale }) {
  const t = useTranslations("rankings");
  const [activeRanking, setActiveRanking] = useState("population");

  // Calculate rankings
  const rankings = useMemo(() => {
    return {
      population: [...countries]
        .filter(c => c.population > 0)
        .sort((a, b) => b.population - a.population)
        .slice(0, 10),
      area: [...countries]
        .filter(c => c.area > 0)
        .sort((a, b) => b.area - a.area)
        .slice(0, 10),
      density: [...countries]
        .filter(c => c.density > 0)
        .sort((a, b) => b.density - a.density)
        .slice(0, 10),
    };
  }, [countries]);

  const formatNumber = (num) => {
    return num?.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US') || "0";
  };

  const formatValue = (value, type) => {
    if (type === "population") {
      if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
      if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
      return formatNumber(value);
    }
    if (type === "area") {
      return `${formatNumber(Math.round(value))} km²`;
    }
    if (type === "density") {
      return `${formatNumber(value)} hab/km²`;
    }
    return formatNumber(value);
  };

  const getChartData = (type) => {
    return rankings[type].map(country => ({
      name: country.name.length > 15 ? country.name.substring(0, 15) + "..." : country.name,
      fullName: country.name,
      value: type === "population" ? country.population : 
             type === "area" ? country.area : 
             country.density,
      flag: country.flag,
    }));
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-primary-200">
          <p className="font-semibold text-primary-900">{payload[0].payload.fullName}</p>
          <p className="text-accent-700 font-medium">
            {formatValue(payload[0].value, activeRanking)}
          </p>
        </div>
      );
    }
    return null;
  };

  const rankingTabs = [
    { id: "population", label: t("population"), icon: "👥" },
    { id: "area", label: t("area"), icon: "🗺️" },
    { id: "density", label: t("density"), icon: "🏙️" },
  ];

  // Orange gradient colors for bars
  const barColors = [
    "#ea580c", // accent-600
    "#f97316", // accent-500
    "#fb923c", // accent-400
    "#fdba74", // accent-300
    "#fed7aa", // accent-200
    "#ffedd5", // accent-100
    "#fff7ed", // accent-50
    "#fed7aa",
    "#fdba74",
    "#fb923c",
  ];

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

        {/* Ranking Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
          {rankingTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveRanking(tab.id)}
              className={`flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeRanking === tab.id
                  ? "bg-accent-600 text-white shadow-lg"
                  : "bg-white text-primary-700 border border-primary-200 hover:bg-primary-50"
              }`}
            >
              <span className="text-xl mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Chart */}
        <div className="card p-8 mb-8">
          <h2 className="text-2xl font-bold text-primary-900 mb-6 text-center">
            {t(`${activeRanking}Title`)}
          </h2>
          
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={getChartData(activeRanking)}
              layout="horizontal"
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: "#6b7280", fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                tick={{ fill: "#6b7280", fontSize: 12 }}
                tickFormatter={(value) => {
                  if (activeRanking === "population") {
                    if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
                    if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
                  }
                  if (activeRanking === "area") {
                    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                  }
                  return value.toLocaleString();
                }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#fff7ed" }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {getChartData(activeRanking).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={barColors[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed List */}
        <div className="card p-6">
          <h3 className="text-xl font-bold text-primary-900 mb-6">
            {t("detailedList")}
          </h3>
          
          <div className="space-y-3">
            {rankings[activeRanking].map((country, index) => (
              <Link
                key={country.name}
                href={`/${locale}/${encodeURIComponent(country.name.toLowerCase())}`}
                className="flex items-center p-4 bg-primary-50 hover:bg-accent-50 rounded-lg transition-colors duration-200 group"
              >
                {/* Rank */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-600 text-white font-bold mr-4">
                  {index + 1}
                </div>

                {/* Flag */}
                <div className="relative w-16 h-12 rounded overflow-hidden border border-primary-200 mr-4">
                  <Image
                    src={country.flag}
                    alt={`Flag of ${country.name}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>

                {/* Country Name */}
                <div className="flex-1">
                  <h4 className="font-semibold text-primary-900 group-hover:text-accent-700 transition-colors">
                    {country.name}
                  </h4>
                </div>

                {/* Value */}
                <div className="text-right">
                  <span className="text-lg font-bold text-accent-700">
                    {formatValue(
                      activeRanking === "population" ? country.population :
                      activeRanking === "area" ? country.area :
                      country.density,
                      activeRanking
                    )}
                  </span>
                </div>

                {/* Arrow */}
                <svg 
                  className="w-5 h-5 ml-4 text-primary-400 group-hover:text-accent-600 transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link href={`/${locale}`} className="btn-secondary">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {t("backHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}

