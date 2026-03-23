import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prestige Estates — Luxury Real Estate",
  description:
    "Prestige Estates offers exclusive access to the world's finest luxury properties. Bespoke advisory, architectural excellence, and discretion at every step.",
  keywords: "luxury real estate, premium properties, high-end homes, prestige estates, Lisbon, Portugal",
  openGraph: {
    title: "Prestige Estates — Luxury Real Estate",
    description: "Curated residences of exceptional distinction.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
