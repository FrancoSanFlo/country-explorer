const API_BASE_URL = "https://restcountries.com/v3.1";

/**
 * Fetches all country names from the REST Countries API
 * @returns {Promise<string[]>} Array of country names sorted alphabetically
 */
export const fetchAllCountriesName = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/all`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    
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
      `${API_BASE_URL}/name/${encodeURIComponent(countryId)}?fullText=true`,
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
 * @returns {Promise<Array<{name: string, flag: string}>>} Array of countries with flags
 */
export const fetchCountriesFlags = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/all`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data
      .map((country) => ({
        name: country.name.common,
        flag: country.flags.png,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error("Error fetching country flags:", error);
    return [];
  }
};
