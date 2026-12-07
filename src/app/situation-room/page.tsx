"use client";

import { SituationRoom } from "@/components/SituationRoom";
import { FactCheckAndHelpline } from "@/components/FactCheckAndHelpline";

export default function SituationRoomPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <SituationRoom />
      <FactCheckAndHelpline />
    </main>
  );
}
