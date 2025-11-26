const API_BASE_URL = "https://restcountries.com/v3.1";

/**
 * Fetches all country names from the REST Countries API
 * @returns {Promise<string[]>} Array of country names sorted alphabetically
 */
export const fetchAllCountriesName = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/all?fields=name`,
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.map((country) => country.name.common).sort();
  } catch (error) {
    console.error("Error fetching country names:", error);
    return [];
  }
};

/**
 * Fetches detailed information for a specific country
 * @param {string} countryId - The country name to search for
 * @returns {Promise<Array>} Array containing country data
 */
export const fetchCountryDetails = async (countryId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/name/${encodeURIComponent(countryId)}?fullText=true&fields=name,capital,region,subregion,population,area,flags,latlng,currencies,languages,borders,timezones,continents`,
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching country details:", error);
    return [];
  }
};

/**
 * Fetches all countries with their flags
 * @returns {Promise<Array<{name: string, flag: string, region: string, population: number}>>} Array of countries with flags
 */
export const fetchCountriesFlags = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/all?fields=name,flags,region,population,capital,languages`,
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data
      .map((country) => ({
        name: country.name.common,
        flag: country.flags.png,
        region: country.region,
        population: country.population,
        capital: country.capital?.[0] || "N/A",
        languages: country.languages ? Object.values(country.languages) : [],
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error("Error fetching country flags:", error);
    return [];
  }
};

/**
 * Fetches countries by region
 * @param {string} region - The region to filter by
 * @returns {Promise<Array>} Array of countries in the region
 */
export const fetchCountriesByRegion = async (region) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/region/${encodeURIComponent(region)}?fields=name,flags,region,population,capital`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data
      .map((country) => ({
        name: country.name.common,
        flag: country.flags.png,
        region: country.region,
        population: country.population,
        capital: country.capital?.[0] || "N/A",
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error("Error fetching countries by region:", error);
    return [];
  }
};

/**
 * Fetches detailed information for country comparison
 * @param {string} countryName - The country name to search for
 * @returns {Promise<Object|null>} Country data for comparison
 */
export const fetchCountryForComparison = async (countryName) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/name/${encodeURIComponent(countryName)}?fullText=true&fields=name,capital,region,subregion,population,area,flags,currencies,languages,continents`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const country = data[0];

    // Format data for comparison
    return {
      name: country.name.common,
      flag: country.flags.svg || country.flags.png,
      capital: country.capital?.[0] || "N/A",
      region: country.region,
      subregion: country.subregion,
      population: country.population,
      area: country.area,
      continents: country.continents?.[0],
      currencies: country.currencies ? Object.values(country.currencies) : [],
      languages: country.languages ? Object.values(country.languages) : [],
    };
  } catch (error) {
    console.error("Error fetching country for comparison:", error);
    return null;
  }
};

/**
 * Fetches multiple countries for comparison
 * @param {string[]} countryNames - Array of country names to compare
 * @returns {Promise<Array>} Array of country data for comparison
 */
export const fetchCountriesForComparison = async (countryNames) => {
  try {
    const promises = countryNames.map(name => fetchCountryForComparison(name));
    const results = await Promise.all(promises);
    return results.filter(country => country !== null);
  } catch (error) {
    console.error("Error fetching countries for comparison:", error);
    return [];
  }
};

/**
 * Fetches a random country from all countries
 * @returns {Promise<string|null>} Random country name
 */
export const fetchRandomCountry = async () => {
  try {
    const countries = await fetchAllCountriesName();
    if (countries.length === 0) return null;
    
    const randomIndex = Math.floor(Math.random() * countries.length);
    return countries[randomIndex];
  } catch (error) {
    console.error("Error fetching random country:", error);
    return null;
  }
};

/**
 * Fetches countries data for quiz (with flags)
 * @param {number} count - Number of countries to fetch
 * @returns {Promise<Array>} Array of countries with name and flag
 */
export const fetchCountriesForQuiz = async (count = 4) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/all?fields=name,flags`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Shuffle and get random countries
    const shuffled = data.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(country => ({
      name: country.name.common,
      flag: country.flags.svg || country.flags.png,
    }));
  } catch (error) {
    console.error("Error fetching countries for quiz:", error);
    return [];
  }
};

/**
 * Fetches all countries for rankings with necessary data
 * @returns {Promise<Array>} Array of countries with population, area, and flags
 */
export const fetchCountriesForRankings = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/all?fields=name,population,area,flags`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.map(country => ({
      name: country.name.common,
      population: country.population || 0,
      area: country.area || 0,
      flag: country.flags.svg || country.flags.png,
      density: country.area && country.population 
        ? Math.round(country.population / country.area) 
        : 0,
    }));
  } catch (error) {
    console.error("Error fetching countries for rankings:", error);
    return [];
  }
};

/**
 * Fetches detailed information for travel calculator
 * @param {string} countryName - The country name to search for
 * @returns {Promise<Object|null>} Country data for travel calculation
 */
export const fetchCountryForTravel = async (countryName) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/name/${encodeURIComponent(countryName)}?fullText=true&fields=name,capital,latlng,timezones,flags`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const country = data[0];

    return {
      name: country.name.common,
      capital: country.capital?.[0] || "N/A",
      latlng: country.latlng || [0, 0],
      timezone: country.timezones?.[0] || "N/A",
      flag: country.flags.svg || country.flags.png,
    };
  } catch (error) {
    console.error("Error fetching country for travel:", error);
    return null;
  }
};

/**
 * Fetches multiple countries for travel calculator
 * @param {string[]} countryNames - Array of country names
 * @returns {Promise<Array>} Array of country data for travel
 */
export const fetchCountriesForTravel = async (countryNames) => {
  try {
    const promises = countryNames.map(name => fetchCountryForTravel(name));
    const results = await Promise.all(promises);
    return results.filter(country => country !== null);
  } catch (error) {
    console.error("Error fetching countries for travel:", error);
    return [];
  }
};

/**
 * Fetches country names for a list of country codes
 * @param {string[]} codes - Array of country codes (alpha-2 or alpha-3)
 * @returns {Promise<Array<{code: string, name: string}>>} Array of country code and name objects
 */
export const fetchCountryNamesByCodes = async (codes) => {
  if (!codes || codes.length === 0) return [];
  
  try {
    const response = await fetch(
      `${API_BASE_URL}/alpha?codes=${codes.join(",")}&fields=cca3,name`,
      {
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.map(country => ({
      code: country.cca3,
      name: country.name.common
    }));
  } catch (error) {
    console.error("Error fetching border countries:", error);
    return [];
  }
};