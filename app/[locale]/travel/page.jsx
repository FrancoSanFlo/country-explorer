import { fetchAllCountriesName } from "../../lib/data";
import TravelClient from "./travel-client";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "travel" });

  return {
    title: t("title"),
    description: t("description"),
    keywords: [
      "travel calculator",
      "distance calculator",
      "flight time",
      "travel distance",
      "country distance",
      "flight duration",
      "travel planning",
      "world travel",
    ],
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      url: `/${locale}/travel`,
    },
    alternates: {
      canonical: `/${locale}/travel`,
      languages: {
        en: `/en/travel`,
        es: `/es/travel`,
      },
    },
  };
}

export default async function TravelPage({ params }) {
  const { locale } = await params;
  const countries = await fetchAllCountriesName();

  return <TravelClient initialCountries={countries} locale={locale} />;
}

