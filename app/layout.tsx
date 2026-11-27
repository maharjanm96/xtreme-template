import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const viewport = {
  themeColor: "#0066ff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://xtreme-energy.com"),
  title: "XTREME ENERGY DRINK | Vitalize Body & Mind",
  description:
    "Next-generation high performance clean energy drink. 180mg organic green coffee caffeine, 1,000mg taurine, 150mg L-theanine, 0g sugar. Experience Classic Voltage, Wild Strawberry, and Atomic Lime.",
  keywords: [
    "energy drink",
    "clean caffeine",
    "sugar free energy",
    "taurine",
    "extreme energy",
    "xtreme energy",
    "esports energy drink",
    "pre workout beverage",
  ],
  authors: [{ name: "XTREME Energy Beverage Co." }],
  openGraph: {
    title: "XTREME ENERGY DRINK | Vitalize Body & Mind",
    description:
      "Zero crash. 180mg clean green coffee caffeine. 3 explosive flavours. Fuel your peak physical and mental performance.",
    images: ["/images/hero_energy_splash.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#fafaf8] text-[#15181e] min-h-screen selection:bg-[#0066ff] selection:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
