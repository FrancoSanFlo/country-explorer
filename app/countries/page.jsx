"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { fetchCountriesFlags } from "../lib/data";
import Spinner from "@/components/spinner";
import CountryCard from "@/components/countryCard";
import Pagination from "@/components/pagination";

const PER_PAGE = 24;
const REGIONS = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function Countries() {
  const [currentPage, setCurrentPage] = useState(1);
  const [countries, setCountries] = useState([]);
  const [allCountries, setAllCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadCountries = async () => {
      const data = await fetchCountriesFlags();
      setAllCountries(data);
      setLoading(false);
    };
    
    loadCountries();
  }, []);

  // Filter countries by region and search query
  const filteredCountries = useMemo(() => {
    let filtered = allCountries;
    
    // Filter by region
    if (selectedRegion !== "All") {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }
    
    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(country => 
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.capital.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [allCountries, selectedRegion, searchQuery]);

  // Paginate filtered countries
  useEffect(() => {
    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;
    setCountries(filteredCountries.slice(start, end));
  }, [currentPage, filteredCountries]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedRegion, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title">
            Explore All Countries
          </h1>
          <p className="text-xl text-gray-600 mt-4">
            Discover {filteredCountries.length} countries around the world
          </p>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Search */}
            <div>
              <label htmlFor="search" className="block text-sm font-semibold text-gray-700 mb-2">
                🔍 Search Countries
              </label>
              <input
                id="search"
                type="text"
                placeholder="Search by name or capital..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field"
              />
            </div>

            {/* Region Filter */}
            <div>
              <label htmlFor="region" className="block text-sm font-semibold text-gray-700 mb-2">
                🌍 Filter by Region
              </label>
              <select
                id="region"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="input-field cursor-pointer"
              >
                {REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedRegion !== "All" || searchQuery) && (
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-sm font-semibold text-gray-600">Active filters:</span>
              {selectedRegion !== "All" && (
                <button
                  onClick={() => setSelectedRegion("All")}
                  className="inline-flex items-center px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium hover:bg-indigo-200 transition-colors"
                >
                  {selectedRegion}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors"
                >
                  "{searchQuery}"
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="mb-6 text-center">
          <p className="text-gray-600">
            Showing <span className="font-bold text-indigo-600">{countries.length}</span> of{" "}
            <span className="font-bold text-indigo-600">{filteredCountries.length}</span> countries
          </p>
        </div>

        {/* Countries Grid */}
        {countries.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
              {countries.map((country) => (
                <CountryCard key={country.name} country={country} />
              ))}
            </div>

            {/* Pagination */}
            {filteredCountries.length > PER_PAGE && (
              <Pagination
                currentPage={currentPage}
                allCountries={filteredCountries}
                setCurrentPage={setCurrentPage}
                perPage={PER_PAGE}
              />
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No countries found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedRegion("All");
              }}
              className="btn-primary"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Back to Home */}
        <div className="flex justify-center mt-12">
          <Link href="/" className="btn-secondary">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
