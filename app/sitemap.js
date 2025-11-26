import { fetchAllCountriesName } from "./lib/data";

export default async function sitemap() {
  const baseUrl = "https://countryexplorer.online";
  const locales = ["en", "es"];

  // Get all countries
  const countries = await fetchAllCountriesName();

  // Generate URLs for both locales
  const localeUrls = [];

  locales.forEach((locale) => {
    // Home pages - siempre con prefijo de locale
    localeUrls.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });

    // Countries listing pages
    localeUrls.push({
      url: `${baseUrl}/${locale}/countries`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });

    // Country comparison page
    localeUrls.push({
      url: `${baseUrl}/${locale}/compare`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });

    // Quiz page
    localeUrls.push({
      url: `${baseUrl}/${locale}/quiz`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });

    // Rankings page
    localeUrls.push({
      url: `${baseUrl}/${locale}/rankings`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });

    // Travel calculator page
    localeUrls.push({
      url: `${baseUrl}/${locale}/travel`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    });

    // Individual country pages
    countries.forEach((country) => {
      localeUrls.push({
        url: `${baseUrl}/${locale}/${encodeURIComponent(
          country.toLowerCase()
        )}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  return localeUrls;
}
