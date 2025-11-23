import "./globals.css";
import { poppins } from "./fonts";
import TopBar from "@/components/topBar";
import Footer from "@/components/footer";

export const metadata = {
  title: {
    default: "Country Explorer",
    template: "%s | Country Explorer",
  },
  description: "Explore countries around the world with detailed information, flags, and interactive maps",
  keywords: ["countries", "geography", "flags", "maps", "world", "explorer"],
  authors: [{ name: "Franco Sánchez" }],
  creator: "Franco Sánchez",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://country-explorer.vercel.app",
    title: "Country Explorer",
    description: "Explore countries around the world",
    siteName: "Country Explorer",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <TopBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
