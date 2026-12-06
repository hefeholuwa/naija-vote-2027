"use client";

import { useEffect, useState } from "react";
import { Calendar } from "lucide-react";

interface CountdownBannerProps {
  title: string;
  presidentialLabel: string;
  governorshipLabel: string;
}

const PRESIDENTIAL_DATE = new Date("2027-01-16T08:30:00+01:00").getTime();
const GOVERNORSHIP_DATE = new Date("2027-02-06T08:30:00+01:00").getTime();

function getDaysRemaining(targetMs: number, nowMs: number): number {
  const diff = targetMs - nowMs;
  if (diff <= 0) return 0;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function CountdownBanner({
  title,
  presidentialLabel,
  governorshipLabel,
}: CountdownBannerProps) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const timer = setInterval(() => setNowMs(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const presDays = nowMs ? getDaysRemaining(PRESIDENTIAL_DATE, nowMs) : null;
  const govDays = nowMs ? getDaysRemaining(GOVERNORSHIP_DATE, nowMs) : null;

  return (
    <section
      aria-label={title}
      className="rounded-2xl border border-emerald-900/15 bg-white p-5 shadow-sm"
    >
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#006b3f]">
        <Calendar className="h-4 w-4" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-xl bg-emerald-50/70 px-4 py-3 border border-emerald-900/10">
          <div>
            <p className="text-xs font-medium text-slate-600">
              {presidentialLabel}
            </p>
            <p className="text-base font-bold text-slate-900">
              January 16, 2027
            </p>
          </div>
          <div className="text-right">
            <span className="inline-block rounded-lg bg-[#006b3f] px-3 py-1 text-sm font-bold text-white">
              {presDays !== null ? `${presDays}d` : "--"}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 border border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-600">
              {governorshipLabel}
            </p>
            <p className="text-base font-bold text-slate-900">
              February 6, 2027
            </p>
          </div>
          <div className="text-right">
            <span className="inline-block rounded-lg bg-slate-800 px-3 py-1 text-sm font-bold text-white">
              {govDays !== null ? `${govDays}d` : "--"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
