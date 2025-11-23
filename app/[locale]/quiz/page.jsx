import QuizClient from "./quiz-client";
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'quiz' });

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      "country quiz",
      "flag quiz",
      "geography game",
      "country flags",
      "learn geography",
      "world flags",
      "trivia game",
      "educational game",
    ],
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: "website",
      url: `/${locale}/quiz`,
    },
    alternates: {
      canonical: `/${locale}/quiz`,
      languages: {
        'en': `/en/quiz`,
        'es': `/es/quiz`,
      },
    },
  };
}

export default async function QuizPage({ params }) {
  const { locale } = await params;

  return <QuizClient locale={locale} />;
}

