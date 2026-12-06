"use client";

import { CalendarDays, CheckCircle2, MinusCircle, Vote } from "lucide-react";
import { getBallotForLocation } from "@/data/constituencies";

interface BallotPreviewProps {
  stateName: string;
  lgaName?: string;
}

export function BallotPreview({ stateName, lgaName }: BallotPreviewProps) {
  const ballot = getBallotForLocation(stateName, lgaName);

  return (
    <div className="mt-6 border border-[#0d1b14] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0d1b14] bg-[#eae8e0] px-5 py-3">
        <div className="flex items-center gap-2">
          <Vote className="h-4 w-4 text-[#006b3f]" aria-hidden="true" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0d1b14]">
            Constituency Ballot Preview · {ballot.stateName}
            {ballot.lgaName ? ` / ${ballot.lgaName}` : ""}
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-slate-600">
          {ballot.senatorialSeats}
        </span>
      </div>

      <div className="grid divide-y divide-[#0d1b14]/15 md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="p-5">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006b3f]">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Jan 16, 2027 · Federal Ballots</span>
          </div>
          <ul className="space-y-3">
            {ballot.jan16Races.map((race) => (
              <li key={race.office} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#006b3f]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-[#0d1b14]">
                    {race.office}
                  </p>
                  <p className="text-xs font-medium text-slate-700">
                    {race.scope}
                  </p>
                  <p className="text-[11px] text-slate-500">{race.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Feb 6, 2027 · State / Local Ballots</span>
          </div>
          <ul className="space-y-3">
            {ballot.feb6Races.map((race) => (
              <li key={race.office} className="flex items-start gap-2.5">
                {race.active ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#006b3f]"
                    aria-hidden="true"
                  />
                ) : (
                  <MinusCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                )}
                <div className={race.active ? "" : "opacity-65"}>
                  <p className="text-sm font-bold text-[#0d1b14]">
                    {race.office}
                  </p>
                  <p className="text-xs font-medium text-slate-700">
                    {race.scope}
                  </p>
                  <p className="text-[11px] text-slate-500">{race.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
