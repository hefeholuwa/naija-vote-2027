import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 Voter Readiness Audit",
  description:
    "Take a 5-point self-audit to verify your original PVC, polling unit proximity, BVAS accreditation knowledge, and election-day preparedness.",
  alternates: { canonical: "/readiness" },
};

export default function ReadinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
