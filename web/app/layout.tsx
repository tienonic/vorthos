import { BASE } from "@/lib/types";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { DataProvider } from "@/components/data-provider";
import { Shell } from "@/components/shell";

const SITE_URL = "https://vorthos.vercel.app";

const dm = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm",
});

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Vorthos",
    url: `${SITE_URL}/`,
    description:
      "A gallery of 20,769 unique Magic: The Gathering card artworks by 644 artists (1993–2016), browsable by colour, mood, subject, year, and artist.",
    inLanguage: "en",
    sameAs: ["https://github.com/tienonic/vorthos"],
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${SITE_URL}/#dataset`,
    name: "Vorthos Magic: The Gathering Artwork Gallery",
    description:
      "20,769 unique Magic: The Gathering card artworks across 395 sets and 644 artists (1993–2016), indexed by colour, mood, subject, and year using Scryfall data.",
    url: `${SITE_URL}/`,
    isAccessibleForFree: true,
    temporalCoverage: "1993/2016",
    dateModified: "2026-11-11",
    keywords: [
      "Magic: The Gathering art",
      "MTG card art gallery",
      "Magic artists",
      "Scryfall artwork",
    ],
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vorthos — A gallery of Magic art",
    template: "%s — Vorthos",
  },
  icons: { icon: BASE + "/icon.svg" },
  description:
    "A gallery of 20,769 unique Magic: The Gathering card artworks by 644 artists (1993–2016). Explore artworks by colour, mood, subject, year, and artist.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Vorthos",
    title: "Vorthos — A gallery of Magic art",
    description:
      "Explore 20,769 unique Magic: The Gathering card artworks by 644 artists (1993–2016) by colour, mood, subject, and year.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Vorthos — A gallery of Magic art",
    description:
      "Explore 20,769 unique Magic: The Gathering card artworks by 644 artists (1993–2016).",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href={BASE + "/data/head.json"}
          as="fetch"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={BASE + "/data/meta.json"}
          as="fetch"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={dm.variable}>
        <DataProvider>
          <Shell>{children}</Shell>
        </DataProvider>
      </body>
    </html>
  );
}
