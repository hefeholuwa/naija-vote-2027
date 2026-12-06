"use client";

import { VoterGuide } from "@/components/VoterGuide";
import { useCivic } from "@/context/CivicContext";

export default function GuidePage() {
  const { content } = useCivic();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <VoterGuide content={content} />
    </main>
  );
}
