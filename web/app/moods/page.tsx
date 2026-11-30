import type { Metadata } from "next";
import { Suspense } from "react";
import { Moods } from "@/components/moods";

export const metadata: Metadata = {
  title: "Moods",
  description:
    "Compare overlapping moods across 20,769 Magic: The Gathering card artworks: Serene, Ominous, Triumphant, Melancholy, Whimsical, Violent, Mysterious, Majestic, Eerie, Radiant, Desolate, and Tender.",
  alternates: { canonical: "/moods/" },
  openGraph: {
    title: "Moods — Vorthos",
    description:
      "Compare overlapping moods across 20,769 Magic: The Gathering card artworks (1993–2016).",
    url: "/moods/",
  },
};

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Moods — Magic: The Gathering artwork overlaps</h1>
      <p className="sr-only">
        Explore overlaps across twelve Magic: The Gathering artwork moods —
        Serene, Ominous, Triumphant, Melancholy, Whimsical, Violent, Mysterious,
        Majestic, Eerie, Radiant, Desolate, and Tender — across 20,769 unique
        artworks from 395 sets and 644 artists (1993–2016).
      </p>
      <Suspense
        fallback={
          <div className="page-width moods-page" aria-label="Loading moods" />
        }
      >
        <Moods />
      </Suspense>
    </>
  );
}
