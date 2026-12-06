"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flag, Loader2, Search } from "lucide-react";

interface PartyRecord {
  acronym: string;
  name: string;
  chairman: string;
  secretary: string;
  active: boolean;
}

export function PartiesDirectory() {
  const [parties, setParties] = useState<PartyRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [filter, setFilter] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.nigeria2.com/api/v1/parties")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: { parties?: PartyRecord[] }) => {
        if (cancelled) return;
        setParties(Array.isArray(data.parties) ? data.parties : []);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const q = filter.trim().toLowerCase();
  const visible = q
    ? parties.filter(
        (p) =>
          p.acronym.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q),
      )
    : parties;

  return (
    <section id="parties" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            06 / Registered Political Parties
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
            Active Political Parties Directory
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Directory of {parties.length > 0 ? `${parties.length} ` : ""}registered Nigerian political parties and national officers.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter by acronym or name"
            aria-label="Filter political parties"
            className="min-h-[40px] w-full border border-[#0d1b14]/30 bg-white pl-9 pr-3 py-1.5 text-xs font-medium text-[#0d1b14] focus:border-[#006b3f] focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 border border-[#0d1b14]/15 bg-white p-6 font-mono text-xs text-slate-600">
          <Loader2 className="h-4 w-4 animate-spin text-[#006b3f]" aria-hidden="true" />
          Loading registered political parties...
        </div>
      ) : error ? (
        <div className="border border-dashed border-[#0d1b14]/30 bg-white p-6 text-xs text-slate-600">
          Could not load the political parties directory right now. Please try again.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((party) => (
            <Link
              key={party.acronym}
              href={`/parties/${encodeURIComponent(party.acronym)}`}
              className="group flex flex-col justify-between border border-[#0d1b14]/20 bg-white p-4 transition-colors hover:border-[#0d1b14] hover:bg-[#eae8e0]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <span className="inline-flex items-center gap-1.5 bg-[#033d27] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    <Flag className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                    {party.acronym}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006b3f]">
                    {party.active ? "ACTIVE" : "REGISTERED"}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-base font-bold text-[#0d1b14] group-hover:text-[#006b3f]">
                  {party.name}
                </h3>
              </div>

              <div>
                <dl className="mt-3 space-y-1 border-t border-slate-100 pt-2.5 text-xs">
                  {party.chairman && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Chairman:</dt>
                      <dd className="text-right font-semibold text-slate-800">
                        {party.chairman}
                      </dd>
                    </div>
                  )}
                  {party.secretary && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Secretary:</dt>
                      <dd className="text-right font-medium text-slate-700">
                        {party.secretary}
                      </dd>
                    </div>
                  )}
                </dl>
                <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#006b3f]">
                  <span>View 2027 Candidates</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
