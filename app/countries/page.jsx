"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { fetchCountriesFlags } from "../lib/data";
import Spinner from "@/components/spinner";
import CountryCard from "@/components/countryCard";
import Pagination from "@/components/pagination";

const PER_PAGE = 20;

export default function Countries() {
  const [currentPage, setCurrentPage] = useState(1);
  const [countries, setCountries] = useState([]);
  const [allCountries, setAllCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCountries = async () => {
      const data = await fetchCountriesFlags();
      setAllCountries(data);
      setLoading(false);
    };
    
    loadCountries();
  }, []);

  useEffect(() => {
    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;
    setCountries(allCountries.slice(start, end));
  }, [currentPage, allCountries]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl mb-8">
        <span className="block xl:inline bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          All Countries
        </span>
      </h1>
      
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-8">
        {countries.map((country) => (
          <CountryCard key={country.name} country={country} />
        ))}
      </div>
      
      <Pagination
        currentPage={currentPage}
        allCountries={allCountries}
        setCurrentPage={setCurrentPage}
      />
      
      <div className="flex flex-col items-center mt-8">
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
