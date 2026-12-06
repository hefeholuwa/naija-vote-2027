import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 Election Situation Room",
  description:
    "Interactive 37-state 2027 Nigeria election map, live Nigerian TV broadcasts, multi-source news wire, geopolitical zone overview, and live field pulse.",
  alternates: { canonical: "/situation-room" },
};

export default function SituationRoomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
