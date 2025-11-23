import Link from "next/link";
import { fetchAllCountriesName } from "../lib/data";
import SelectCountry from "@/components/selectCountry";
import RandomCountryButton from "@/components/random-country-button";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
    keywords: t("keywords").split(", "),
    authors: [
      { name: "Franco Sánchez", url: "https://github.com/FrancoSanFlo" },
    ],
    creator: "Franco Sánchez",
    publisher: "Country Explorer",
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      url: "https://countryexplorer.online",
      title: t("title"),
      description: t("description"),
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
      title: t("title"),
      description: t("description"),
      images: ["/og-image.png"],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        es: "/es",
      },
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
}

async function CountrySelector({ locale }) {
  const countries = await fetchAllCountriesName();
  return <SelectCountry countries={countries} locale={locale} />;
}

export default async function Home({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-primary-900">
              {t("home.hero.title")}
            </h1>

            <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-primary-600 leading-relaxed">
              {t.rich("home.hero.subtitle", {
                count: "250+",
                span: (chunks) => (
                  <span className="font-semibold text-primary-900">
                    {chunks}
                  </span>
                ),
              })}
            </p>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-lg border border-primary-200">
                <div className="text-3xl font-bold text-primary-900">250+</div>
                <div className="text-sm text-primary-600 mt-2">
                  {t("home.hero.countries")}
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-primary-200">
                <div className="text-3xl font-bold text-primary-900">
                  {t("home.hero.population")}
                </div>
                <div className="text-sm text-primary-600 mt-2">
                  {t("home.hero.populationLabel")}
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-primary-200">
                <div className="text-3xl font-bold text-primary-900">
                  {t("home.hero.unMembers")}
                </div>
                <div className="text-sm text-primary-600 mt-2">
                  {t("home.hero.unMembersLabel")}
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg border border-primary-200">
                <div className="text-3xl font-bold text-primary-900">
                  {t("home.hero.continents")}
                </div>
                <div className="text-sm text-primary-600 mt-2">
                  {t("home.hero.continentsLabel")}
                </div>
              </div>
            </div>

            {/* Country Selector */}
            <div className="mt-16 max-w-2xl mx-auto">
              <h2 className="text-xl font-semibold text-primary-900 mb-6">
                {t("home.hero.startExploring")}
              </h2>
              <Suspense
                fallback={
                  <div className="input-field animate-fade-in bg-primary-100">
                    {t("home.hero.loadingCountries")}
                  </div>
                }
              >
                <CountrySelector locale={locale} />
              </Suspense>
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href={`/${locale}/countries`} className="btn-primary">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {t("home.hero.browseAll")}
              </Link>

              <RandomCountryButton />

              <Link href={`/${locale}/quiz`} className="btn-secondary">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                {t("home.hero.playQuiz")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">{t("home.features.title")}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {/* Feature 1 */}
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {t("home.features.interactiveMaps.title")}
              </h3>
              <p className="text-primary-600 text-sm">
                {t("home.features.interactiveMaps.description")}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {t("home.features.detailedStats.title")}
              </h3>
              <p className="text-primary-600 text-sm">
                {t("home.features.detailedStats.description")}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {t("home.features.globalCoverage.title")}
              </h3>
              <p className="text-primary-600 text-sm">
                {t("home.features.globalCoverage.description")}
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {t("home.features.currencyInfo.title")}
              </h3>
              <p className="text-primary-600 text-sm">
                {t("home.features.currencyInfo.description")}
              </p>
            </div>

            {/* Feature 5 */}
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {t("home.features.languages.title")}
              </h3>
              <p className="text-primary-600 text-sm">
                {t("home.features.languages.description")}
              </p>
            </div>

            {/* Feature 6 */}
            <div className="card-hover p-6 text-center">
              <div className="w-12 h-12 mx-auto bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary-900"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {t("home.features.fastModern.title")}
              </h3>
              <p className="text-primary-600 text-sm">
                {t("home.features.fastModern.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t("home.cta.title")}
          </h2>
          <p className="text-lg text-primary-200 mb-10">
            {t("home.cta.subtitle")}
          </p>
          <Link
            href={`/${locale}/countries`}
            className="inline-flex items-center px-6 py-3 bg-white text-primary-900 font-semibold rounded-lg hover:bg-primary-50 transition-colors duration-200"
          >
            <span>{t("home.cta.button")}</span>
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
