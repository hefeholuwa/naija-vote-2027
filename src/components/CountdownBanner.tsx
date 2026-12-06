"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock } from "lucide-react";

interface CountdownBannerProps {
  title: string;
  presidentialLabel: string;
  governorshipLabel: string;
  variant?: "dossier" | "ticker";
}

const PRESIDENTIAL_DATE = new Date("2027-01-16T08:30:00+01:00").getTime();
const GOVERNORSHIP_DATE = new Date("2027-02-06T08:30:00+01:00").getTime();

function getTimeRemaining(targetMs: number, nowMs: number) {
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  return { days, hours };
}

export function CountdownBanner({
  title,
  presidentialLabel,
  governorshipLabel,
  variant = "dossier",
}: CountdownBannerProps) {
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
    const timer = setInterval(() => setNowMs(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const pres = nowMs ? getTimeRemaining(PRESIDENTIAL_DATE, nowMs) : null;
  const gov = nowMs ? getTimeRemaining(GOVERNORSHIP_DATE, nowMs) : null;

  if (variant === "ticker") {
    return (
      <div className="border-b border-white/10 bg-[#0d1b14] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] sm:px-6">
          <div className="flex items-center gap-2 font-mono uppercase tracking-wider text-emerald-300">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            <span>2027 Nigeria General Elections</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums text-slate-200">
            <span>
              PRESIDENTIAL:{" "}
              <strong className="text-white">
                {pres !== null ? `${pres.days}d ${pres.hours}h` : "--"}
              </strong>{" "}
              (JAN 16)
            </span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span>
              GOVERNORSHIP:{" "}
              <strong className="text-white">
                {gov !== null ? `${gov.days}d ${gov.hours}h` : "--"}
              </strong>{" "}
              (FEB 06)
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label={title}
      className="border border-[#0d1b14] bg-[#0d1b14] text-white"
    >
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{title}</span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
          <Clock className="h-3 w-3 text-emerald-400" aria-hidden="true" />
          08:30 WAT
        </span>
      </div>

      <div className="divide-y divide-white/15">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/90">
              {presidentialLabel}
            </p>
            <p className="font-display mt-0.5 text-lg font-bold tracking-tight text-white">
              January 16, 2027
            </p>
          </div>
          <div className="shrink-0 bg-[#006b3f] px-3.5 py-2 text-right">
            <span className="block font-mono text-2xl font-bold leading-none tabular-nums text-white">
              {pres !== null ? pres.days : "--"}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-widest text-emerald-100">
              Days {pres !== null ? `+ ${pres.hours}h` : ""}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {governorshipLabel}
            </p>
            <p className="font-display mt-0.5 text-lg font-bold tracking-tight text-white">
              February 6, 2027
            </p>
          </div>
          <div className="shrink-0 border border-white/20 bg-white/5 px-3.5 py-2 text-right">
            <span className="block font-mono text-2xl font-bold leading-none tabular-nums text-white">
              {gov !== null ? gov.days : "--"}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-widest text-slate-300">
              Days {gov !== null ? `+ ${gov.hours}h` : ""}
            </span>
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-4 border-t border-white/15 bg-[#07110c] text-center">
        <div className="border-r border-white/10 px-2 py-3">
          <dd className="font-mono text-base font-bold tabular-nums text-white">
            37
          </dd>
          <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            States
          </dt>
        </div>
        <div className="border-r border-white/10 px-2 py-3">
          <dd className="font-mono text-base font-bold tabular-nums text-white">
            774
          </dd>
          <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            LGAs
          </dt>
        </div>
        <div className="border-r border-white/10 px-2 py-3">
          <dd className="font-mono text-base font-bold tabular-nums text-white">
            8,809
          </dd>
          <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Wards
          </dt>
        </div>
        <div className="px-2 py-3">
          <dd className="font-mono text-base font-bold tabular-nums text-emerald-300">
            176k+
          </dd>
          <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Units
          </dt>
        </div>
      </dl>
    </section>
  );
}
