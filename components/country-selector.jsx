"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";

export default function CountrySelector({
  countries,
  selectedCountries,
  onCountrySelect,
  placeholder,
  disabled = false
}) {
  const t = useTranslations("compare");
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCountries, setFilteredCountries] = useState(countries);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Filter countries based on search term
  useEffect(() => {
    const filtered = countries.filter(country =>
      country.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCountries(filtered);
  }, [searchTerm, countries]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCountryClick = (country) => {
    onCountrySelect(country);
    setSearchTerm("");
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const isSelected = (country) => selectedCountries.includes(country);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Selected Countries Display */}
      {selectedCountries.length > 0 && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-2">
            {selectedCountries.map((country) => (
              <div
                key={country}
                className="inline-flex items-center px-3 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium border border-primary-200"
              >
                <span>{country}</span>
                <button
                  onClick={() => onCountrySelect(country)}
                  className="ml-2 text-primary-500 hover:text-primary-700"
                  aria-label={`Remove ${country}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onClick={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={`input-field w-full pr-10 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          role="combobox"
        />

        {/* Dropdown Arrow */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={disabled}
          className={`absolute inset-y-0 right-0 flex items-center pr-3 ${disabled ? 'cursor-not-allowed' : ''}`}
          aria-label="Toggle dropdown"
        >
          <svg
            className={`w-5 h-5 text-primary-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Dropdown */}
      {isOpen && !disabled && (
        <div
          className="absolute z-50 w-full mt-1 bg-white border border-primary-200 rounded-lg shadow-lg max-h-60 overflow-auto"
          role="listbox"
        >
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <button
                key={country}
                onClick={() => handleCountryClick(country)}
                className={`w-full px-4 py-3 text-left hover:bg-primary-50 focus:bg-primary-50 focus:outline-none transition-colors ${
                  isSelected(country)
                    ? 'bg-primary-100 text-primary-800 font-medium'
                    : 'text-primary-700'
                }`}
                role="option"
                aria-selected={isSelected(country)}
              >
                <div className="flex items-center justify-between">
                  <span>{country}</span>
                  {isSelected(country) && (
                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </button>
            ))
          ) : (
            <div className="px-4 py-3 text-primary-500 text-center">
              {t("noCountries")}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
