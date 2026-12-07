"use client";

import { useCivic } from "@/context/CivicContext";
import { VoterGuide } from "@/components/VoterGuide";
import { PvcTroubleshooter } from "@/components/PvcTroubleshooter";

export default function GuidePage() {
  const { content } = useCivic();

  return (
    <main className="mx-auto w-full max-w-7xl space-y-12 px-4 py-10 sm:px-6">
      <VoterGuide content={content} />
      <PvcTroubleshooter />
    </main>
  );
}
