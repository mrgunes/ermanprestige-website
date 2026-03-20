import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Erman Prestige | Luxury Kitchen Design — NJ & NYC",
  description:
    "Irina Erman — luxury kitchen designer with 20+ years of experience serving NJ & NYC homeowners. Get your free design concept today.",
  keywords: [
    "kitchen designer NJ",
    "kitchen designer NYC",
    "luxury kitchen design NJ",
    "custom kitchen design",
    "modern luxury kitchen",
  ],
  openGraph: {
    title: "Erman Prestige | Luxury Kitchen Design — NJ & NYC",
    description:
      "Over 20 years creating custom luxury kitchens for NJ & NYC homeowners.",
    url: "https://ermanprestige.com",
    siteName: "Erman Prestige",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
