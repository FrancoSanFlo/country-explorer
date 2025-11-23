import { fetchAllCountriesName } from './lib/data'

export default async function sitemap() {
  const baseUrl = 'https://country-explorer.vercel.app'
  
  // Get all countries
  const countries = await fetchAllCountriesName()
  
  // Generate country URLs
  const countryUrls = countries.map((country) => ({
    url: `${baseUrl}/${encodeURIComponent(country.toLowerCase())}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/countries`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...countryUrls,
  ]
}
