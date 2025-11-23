"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchCountryDetails } from "../lib/data";
import Spinner from "@/components/spinner";
import CountryInfo from "@/components/countryInfo";
import dynamic from "next/dynamic";

// Import CountryMap with SSR disabled for Leaflet compatibility
const CountryMap = dynamic(() => import("@/components/countryMap"), {
  ssr: false,
  loading: () => <Spinner />,
});

export default function CountryDetails({ params }) {
  const [countryData, setCountryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fetchCountryDetails(params.countryId);
        setCountryData(data);
      } catch (error) {
        console.error("Error loading country details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params.countryId]);

  const goBack = () => {
    router.back();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
        <Spinner />
      </div>
    );
  }

  if (!countryData || countryData.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Country not found</h2>
        <button
          onClick={goBack}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg transition-all duration-200"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-6 px-4 sm:px-6 lg:px-8">
      <button
        onClick={goBack}
        className="mb-6 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
      >
        ← Go Back
      </button>

      <h2 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-4xl mb-8">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          Country Details
        </span>
      </h2>
      
      <div className="flex flex-wrap md:w-[80%] sm:w-[90%] w-full md:justify-between sm:justify-center gap-6">
        <div className="flex-1 min-w-[300px] p-6 bg-white rounded-xl shadow-lg">
          <CountryInfo countryData={countryData} />
        </div>
        
        <div className="flex-1 min-w-[300px] p-6 bg-white rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Map of {countryData[0].name.common}
          </h3>
          <CountryMap countryData={countryData[0]} />
        </div>
      </div>
    </div>
  );
}
