import { Poppins } from "next/font/google";

export const poppins = Poppins({
  weight: ["100", "200", "400", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-poppins",
});
