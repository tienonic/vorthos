import type { Metadata } from "next";
import { Artists } from "@/components/artists";

export const metadata: Metadata = {
  title: "Artists",
  description:
    "Directory of 644 Magic: The Gathering card artists across 20,769 unique artworks (1993–2016), sortable by artwork count or name.",
  alternates: { canonical: "/artists/" },
  openGraph: {
    title: "Artists — Vorthos",
    description:
      "Directory of 644 Magic: The Gathering card artists across 20,769 unique artworks (1993–2016).",
    url: "/artists/",
  },
};

export default function Page() {
  return (
    <>
      <p className="sr-only">
        Browse 644 Magic: The Gathering card artists across 20,769 unique
        artworks from 1993 to 2016, sorted by artwork count or alphabetically.
      </p>
      <Artists />
    </>
  );
}
