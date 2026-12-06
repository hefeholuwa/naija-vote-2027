import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 Election Day Playbook & Voter Rights",
  description:
    "Step-by-step Nigerian voting guide, BVAS accreditation rules, PVC tips, and your legal rights at the polling unit in English, Pidgin, Hausa, Yoruba, and Igbo.",
  alternates: { canonical: "/guide" },
};

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
