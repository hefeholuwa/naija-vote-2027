"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PollingUnitLocator } from "@/components/PollingUnitLocator";
import { useCivic } from "@/context/CivicContext";

function LocatorContent() {
  const { content } = useCivic();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <PollingUnitLocator
        title={content.locatorTitle}
        subtitle={content.locatorSubtitle}
        externalQuery={initialQ}
      />
    </main>
  );
}

export default function LocatorPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 font-mono text-xs text-slate-600 sm:px-6">
          Loading Polling Unit Locator...
        </div>
      }
    >
      <LocatorContent />
    </Suspense>
  );
}
