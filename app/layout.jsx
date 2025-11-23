import "./globals.css";
import { poppins } from "./fonts";
import TopBar from "@/components/topBar";
import Footer from "@/components/footer";

export const metadata = {
  metadataBase: new URL('https://country-explorer.vercel.app'),
  title: {
    default: "Country Explorer - Discover the World",
    template: "%s | Country Explorer",
  },
  description: "Explore detailed information about every country in the world. Discover flags, populations, currencies, languages, and interactive maps. Your ultimate geography companion.",
  keywords: [
    "countries",
    "geography",
    "world",
    "flags",
    "maps",
    "population",
    "currencies",
    "languages",
    "travel",
    "education",
    "atlas",
    "nations",
    "continents",
    "capitals",
  ],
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
  alternates: {
    canonical: "https://country-explorer.vercel.app",
  },
  category: "education",
};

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

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://restcountries.com" />
        <link rel="dns-prefetch" href="https://restcountries.com" />
      </head>
      <body className={`${poppins.className} antialiased flex flex-col min-h-screen`}>
        <TopBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
