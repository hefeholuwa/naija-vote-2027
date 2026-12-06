import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NaijaVote 2027 | Voter Education & Polling Unit Locator",
    short_name: "NaijaVote 2027",
    description:
      "Non-partisan Nigerian civic tool for polling unit lookup, constituency ballots, voting guides, and election-day verification.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f3ee",
    theme_color: "#033d27",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
