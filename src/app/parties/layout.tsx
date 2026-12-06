import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registered Political Parties & 2027 Candidates",
  description:
    "Directory of registered Nigerian political parties, national executive officers, secretariat addresses, and 2027 contesting candidate positions.",
  alternates: { canonical: "/parties" },
};

export default function PartiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
