import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 IReV Results Desk & Form EC8A Audit",
  description:
    "Verify polling unit uploads on INEC IReV, audit Form EC8A tallies for over-voting under Electoral Act 2022, and submit live polling unit status check-ins.",
  alternates: { canonical: "/results" },
};

export default function ResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
