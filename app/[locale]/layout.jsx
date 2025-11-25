import "../globals.css";
import { poppins } from "../fonts";
import TopBar from "@/components/topBar";
import Footer from "@/components/footer";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import { Analytics } from '@vercel/analytics/react';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  
  return {
    metadataBase: new URL('https://country-explorer.vercel.app'),
    title: {
      default: t('title'),
      template: "%s | Country Explorer",
    },
    description: t('description'),
    keywords: t('keywords').split(', '),
    authors: [{ name: "Franco Sánchez", url: "https://github.com/FrancoSanFlo" }],
    creator: "Franco Sánchez",
    publisher: "Country Explorer",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: "website",
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      url: "https://country-explorer.vercel.app",
      title: t('title'),
      description: t('description'),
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
      title: t('title'),
      description: t('description'),
      images: ["/og-image.png"],
      creator: "@FrancoSanFlo",
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.json",
    verification: {
      google: "google-site-verification-code",
    },
    category: "education",
  };
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#667eea' },
    { media: '(prefers-color-scheme: dark)', color: '#1a202c' },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  
  // Validar que el locale es válido
  if (!locales.includes(locale)) {
    notFound();
  }

  // Obtener los mensajes para el locale actual
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://restcountries.com" />
        <link rel="dns-prefetch" href="https://restcountries.com" />
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8405133113226454"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className={`${poppins.className} antialiased flex flex-col min-h-screen`}>
        <NextIntlClientProvider messages={messages}>
          <TopBar />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}

