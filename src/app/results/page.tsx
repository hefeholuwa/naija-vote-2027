"use client";

import { LiveResultsChecker } from "@/components/LiveResultsChecker";
import { UnitStatusPulse } from "@/components/UnitStatusPulse";

export default function ResultsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-14 px-4 py-10 sm:px-6">
      <LiveResultsChecker />
      <UnitStatusPulse />
    </main>
  );
}
