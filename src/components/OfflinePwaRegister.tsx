"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

export function OfflinePwaRegister() {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [swReady, setSwReady] = useState<boolean>(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => setSwReady(true))
        .catch(() => setSwReady(false));
    }

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  if (!isOnline) {
    return (
      <span className="inline-flex items-center gap-1.5 border border-[#b45309] bg-[#fffbeb] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
        <WifiOff className="h-3 w-3" aria-hidden="true" />
        Offline Mode
      </span>
    );
  }

  if (!swReady) return null;

  return (
    <span className="hidden xl:inline-flex items-center gap-1.5 border border-[#006b3f]/30 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#006b3f]">
      <Wifi className="h-3 w-3" aria-hidden="true" />
      Offline Ready
    </span>
  );
}
