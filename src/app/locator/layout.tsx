import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polling Unit Locator & 2027 Ballot Preview",
  description:
    "Search all 176,846 INEC polling units across 37 states, 774 LGAs, and 8,809 wards. Save your Digital Voter Pass and preview your 2027 ballots.",
  alternates: { canonical: "/locator" },
};

export default function LocatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
