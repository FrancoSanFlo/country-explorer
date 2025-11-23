"use client";

import { useRouter } from "next/navigation";

export default function SelectCountry({ countries = [] }) {
  const router = useRouter();

  const handleChange = (event) => {
    const selectedCountry = event.target.value;
    if (selectedCountry && selectedCountry !== "0") {
      router.push(`/${selectedCountry}`);
    }
  };

  return (
    <div className="w-full max-w-md">
      {countries.length === 0 && (
        <p className="text-center text-gray-600">Countries are not available</p>
      )}
      {countries.length > 0 && (
        <select
          name="select"
          defaultValue="0"
          onChange={handleChange}
          className="w-full px-4 py-3 bg-white text-gray-900 border-2 border-indigo-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 cursor-pointer hover:border-indigo-400"
          aria-label="Select a country"
        >
          <option value="0">Select a country</option>
          {countries.map((country, index) => (
            <option key={index} value={country}>
              {country}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
