import Link from "next/link";
import { fetchAllCountriesName } from "./lib/data";
import SelectCountry from "@/components/selectCountry";
import { Suspense } from "react";

export const metadata = {
  title: "Country Explorer - Discover the World",
  description: "Explore detailed information about every country in the world. Discover flags, populations, currencies, languages, and interactive maps. Your ultimate geography companion.",
  keywords: ["countries", "geography", "world", "flags", "maps", "population", "currencies", "languages", "travel", "education"],
  authors: [{ name: "Franco Sánchez", url: "https://github.com/FrancoSanFlo" }],
  creator: "Franco Sánchez",
  publisher: "Country Explorer",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://country-explorer.vercel.app",
    title: "Country Explorer - Discover the World",
    description: "Explore detailed information about every country in the world with interactive maps and comprehensive data.",
    siteName: "Country Explorer",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Country Explorer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Country Explorer - Discover the World",
    description: "Explore detailed information about every country in the world",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

async function CountrySelector() {
  const countries = await fetchAllCountriesName();
  return <SelectCountry countries={countries} />;
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: "2s" }}></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: "4s" }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6">
              <span className="block gradient-text animate-pulse-slow">
                Discover the World
              </span>
            </h1>
            
            <p className="mt-6 max-w-3xl mx-auto text-xl sm:text-2xl text-gray-600 font-light leading-relaxed">
              Explore <span className="font-semibold text-indigo-600">250+ countries</span> with detailed information, 
              interactive maps, and comprehensive data about our beautiful planet.
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="card p-6">
                <div className="text-4xl font-bold gradient-text">250+</div>
                <div className="text-sm text-gray-600 mt-2">Countries</div>
              </div>
              <div className="card p-6">
                <div className="text-4xl font-bold gradient-text">7.9B</div>
                <div className="text-sm text-gray-600 mt-2">Population</div>
              </div>
              <div className="card p-6">
                <div className="text-4xl font-bold gradient-text">195</div>
                <div className="text-sm text-gray-600 mt-2">UN Members</div>
              </div>
              <div className="card p-6">
                <div className="text-4xl font-bold gradient-text">6</div>
                <div className="text-sm text-gray-600 mt-2">Continents</div>
              </div>
            </div>

            {/* Country Selector */}
            <div className="mt-16 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                🔍 Start Exploring
              </h2>
              <Suspense fallback={
                <div className="input-field animate-pulse bg-gray-100">
                  Loading countries...
                </div>
              }>
                <CountrySelector />
              </Suspense>
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/countries" className="btn-primary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Browse All Countries
              </Link>
              
              <a href="#features" className="btn-secondary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">Powerful Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {/* Feature 1 */}
            <div className="card-hover p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Interactive Maps</h3>
              <p className="text-gray-600">Explore countries with beautiful, interactive maps powered by Leaflet.</p>
            </div>

            {/* Feature 2 */}
            <div className="card-hover p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Detailed Statistics</h3>
              <p className="text-gray-600">Access comprehensive data including population, area, currencies, and more.</p>
            </div>

            {/* Feature 3 */}
            <div className="card-hover p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-pink-500 to-red-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Global Coverage</h3>
              <p className="text-gray-600">Information about every country, territory, and region around the world.</p>
            </div>

            {/* Feature 4 */}
            <div className="card-hover p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Currency Info</h3>
              <p className="text-gray-600">Learn about different currencies, their symbols, and exchange codes.</p>
            </div>

            {/* Feature 5 */}
            <div className="card-hover p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Languages</h3>
              <p className="text-gray-600">Discover the official and spoken languages of each country.</p>
            </div>

            {/* Feature 6 */}
            <div className="card-hover p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Fast & Modern</h3>
              <p className="text-gray-600">Built with Next.js 15 and React 19 for blazing-fast performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl text-indigo-100 mb-10">
            Start your journey around the world today. Discover fascinating facts about every country.
          </p>
          <Link href="/countries" className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300">
            <span className="text-lg">Explore All Countries</span>
            <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
