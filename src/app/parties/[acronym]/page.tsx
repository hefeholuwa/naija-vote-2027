"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  Flag,
  Loader2,
  UserCheck,
  Users,
} from "lucide-react";
import {
  CANDIDATE_OFFICES,
  CandidateOffice,
  getCandidatesForParty,
} from "@/data/candidates2027";

interface PartyDetail {
  acronym: string;
  name: string;
  chairman?: string;
  secretary?: string;
  treasurer?: string;
  financial_secretary?: string;
  legal_adviser?: string;
  address?: string;
  active?: boolean;
}

export default function PartyDetailPage() {
  const params = useParams<{ acronym: string }>();
  const acronym = decodeURIComponent(params?.acronym || "");

  const [party, setParty] = useState<PartyDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [officeFilter, setOfficeFilter] = useState<"ALL" | CandidateOffice>(
    "ALL",
  );
  const [stateFilter, setStateFilter] = useState<string>("");

  useEffect(() => {
    if (!acronym) return;
    let cancelled = false;
    setLoading(true);

    fetch(
      `https://api.nigeria2.com/api/v1/parties/${encodeURIComponent(acronym)}`,
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PartyDetail | null) => {
        if (!cancelled) {
          setParty(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [acronym]);

  const allCandidates = getCandidatesForParty(acronym);
  const statesAvailable = Array.from(
    new Set(allCandidates.map((c) => c.state)),
  ).sort();

  const filteredCandidates = allCandidates.filter((c) => {
    if (officeFilter !== "ALL" && c.office !== officeFilter) return false;
    if (stateFilter && c.state !== stateFilter) return false;
    return true;
  });

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <Link
          href="/parties"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-[#006b3f] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to All Parties
        </Link>

        {loading ? (
          <div className="mt-4 flex items-center gap-2 border border-[#0d1b14]/20 bg-white p-6 font-mono text-xs text-slate-600">
            <Loader2
              className="h-4 w-4 animate-spin text-[#006b3f]"
              aria-hidden="true"
            />
            Loading party dossier...
          </div>
        ) : !party ? (
          <div className="mt-4 border border-[#0d1b14] bg-white p-6">
            <h1 className="font-display text-2xl font-extrabold text-[#0d1b14]">
              Party Not Found ({acronym})
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Could not load details for this political party.
            </p>
          </div>
        ) : (
          <div className="mt-4 border border-[#0d1b14] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0d1b14] bg-[#033d27] px-6 py-5 text-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-white px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#033d27]">
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    {party.acronym}
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                    Registered Political Party
                  </span>
                </div>
                <h1 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {party.name}
                </h1>
              </div>

              <a
                href="https://www.inecnigeria.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/30 bg-white/10 px-3.5 py-2 font-mono text-xs font-bold uppercase text-white hover:bg-white/20"
              >
                INEC Party Portal
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-2">
              <div>
                <h2 className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#006b3f]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  National Executive Officers
                </h2>
                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-500">National Chairman</dt>
                    <dd className="text-right font-bold text-[#0d1b14]">
                      {party.chairman || "Not listed"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-500">National Secretary</dt>
                    <dd className="text-right font-semibold text-slate-800">
                      {party.secretary || "Not listed"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-500">National Treasurer</dt>
                    <dd className="text-right font-medium text-slate-700">
                      {party.treasurer || "Not listed"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-500">Financial Secretary</dt>
                    <dd className="text-right font-medium text-slate-700">
                      {party.financial_secretary || "Not listed"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500">Legal Adviser</dt>
                    <dd className="text-right font-medium text-slate-700">
                      {party.legal_adviser || "Not listed"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#006b3f]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  National Secretariat
                </h2>
                <p className="border border-[#0d1b14]/15 bg-[#f4f3ee]/60 p-4 text-xs leading-relaxed text-slate-700">
                  {party.address ||
                    "National secretariat address not provided in directory."}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="border border-[#0d1b14] bg-white p-6">
        <div className="mb-5 flex flex-col gap-3 border-b border-[#0d1b14]/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
              2027 General Elections
            </p>
            <h2 className="font-display mt-1 flex items-center gap-2 text-2xl font-extrabold text-[#0d1b14]">
              <UserCheck className="h-5 w-5 text-[#006b3f]" aria-hidden="true" />
              Contesting Candidates by Position ({acronym.toUpperCase()})
            </h2>
          </div>

          {statesAvailable.length > 0 && (
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              aria-label="Filter candidates by state"
              className="min-h-[38px] border border-[#0d1b14]/30 bg-[#f4f3ee] px-3 py-1.5 font-mono text-xs font-bold text-[#0d1b14]"
            >
              <option value="">All States</option>
              {statesAvailable.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="mb-6 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={officeFilter === "ALL"}
            onClick={() => setOfficeFilter("ALL")}
            className={`cursor-pointer border px-3 py-1.5 font-mono text-xs font-bold uppercase ${
              officeFilter === "ALL"
                ? "border-[#0d1b14] bg-[#0d1b14] text-white"
                : "border-[#0d1b14]/25 bg-[#f4f3ee] text-[#0d1b14] hover:bg-[#eae8e0]"
            }`}
          >
            All Positions
          </button>
          {CANDIDATE_OFFICES.map((office) => (
            <button
              key={office}
              type="button"
              aria-pressed={officeFilter === office}
              onClick={() => setOfficeFilter(office)}
              className={`cursor-pointer border px-3 py-1.5 font-mono text-xs font-bold uppercase ${
                officeFilter === office
                  ? "border-[#006b3f] bg-[#006b3f] text-white"
                  : "border-[#0d1b14]/25 bg-[#f4f3ee] text-[#0d1b14] hover:bg-[#eae8e0]"
              }`}
            >
              {office}
            </button>
          ))}
        </div>

        {filteredCandidates.length === 0 ? (
          <div className="border border-dashed border-[#0d1b14]/30 bg-[#f4f3ee]/60 p-8 text-center">
            <p className="font-display text-base font-bold text-[#0d1b14]">
              Official 2027{" "}
              {officeFilter === "ALL" ? "" : `${officeFilter} `}nominations for{" "}
              {acronym.toUpperCase()} are pending INEC final publication
            </p>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-slate-600">
              INEC publishes final lists of cleared candidates for Presidential, Governorship, Senate, House of Representatives, and State Assembly races after party primaries and substitution windows close.
            </p>
            <a
              href="https://www.inecnigeria.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 bg-[#006b3f] px-4 py-2 font-mono text-xs font-bold uppercase text-white hover:bg-[#033d27]"
            >
              Check Official INEC Updates
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCandidates.map((cand) => (
              <article
                key={cand.id}
                className="border border-[#0d1b14]/20 bg-[#f4f3ee]/50 p-4"
              >
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                  <span className="bg-[#033d27] px-2 py-0.5 text-white">
                    {cand.office}
                  </span>
                  <span className="text-[#006b3f]">{cand.status}</span>
                </div>
                <h3 className="font-display mt-2.5 text-base font-extrabold text-[#0d1b14]">
                  {cand.name}
                </h3>
                {cand.runningMate && (
                  <p className="mt-0.5 text-xs text-slate-700">
                    Running Mate: {cand.runningMate}
                  </p>
                )}
                <p className="mt-1.5 font-mono text-[11px] text-slate-600">
                  {cand.state} · {cand.constituency}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
