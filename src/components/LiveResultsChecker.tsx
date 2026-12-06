"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Radio,
  Search,
} from "lucide-react";
import type { InecPollingUnit } from "@/components/PollingUnitLocator";

const STORAGE_KEY = "naijavote_saved_pu_v2";

const EC8A_CHECKLIST = [
  "Confirm the Polling Unit code at the top of Form EC8A matches your unit code.",
  "Check that Total Votes Cast (Valid + Rejected) does not exceed BVAS Accredited Voters.",
  "Verify the Presiding Officer signature, date, and official INEC stamp.",
  "Confirm party agents present signed the sheet before it was photographed for IReV.",
];

export function LiveResultsChecker() {
  const [savedUnit, setSavedUnit] = useState<InecPollingUnit | null>(null);
  const [puCodeInput, setPuCodeInput] = useState<string>("");
  const [electionType, setElectionType] = useState<"presidential" | "governorship">(
    "presidential",
  );

  // Form EC8A arithmetic & over-voting verifier state
  const [accredited, setAccredited] = useState<string>("");
  const [validVotes, setValidVotes] = useState<string>("");
  const [rejectedVotes, setRejectedVotes] = useState<string>("");

  useEffect(() => {
    const syncSavedUnit = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as InecPollingUnit;
          setSavedUnit(parsed);
          setPuCodeInput((prev) => prev || parsed.full_code);
        } else {
          setSavedUnit(null);
        }
      } catch {
        // Ignore storage read errors
      }
    };

    syncSavedUnit();
    window.addEventListener("storage", syncSavedUnit);
    return () => window.removeEventListener("storage", syncSavedUnit);
  }, []);

  const accNum = accredited.trim() === "" ? null : Number(accredited);
  const valNum = validVotes.trim() === "" ? null : Number(validVotes);
  const rejNum = rejectedVotes.trim() === "" ? null : Number(rejectedVotes);

  const hasValidNumbers =
    accNum !== null &&
    valNum !== null &&
    rejNum !== null &&
    !Number.isNaN(accNum) &&
    !Number.isNaN(valNum) &&
    !Number.isNaN(rejNum) &&
    accNum >= 0 &&
    valNum >= 0 &&
    rejNum >= 0;

  const totalCast = hasValidNumbers ? valNum + rejNum : null;
  const isOverVoting =
    hasValidNumbers && totalCast !== null && totalCast > accNum;
  const turnoutPct =
    hasValidNumbers && accNum > 0 && totalCast !== null
      ? Math.min(999, Math.round((totalCast / accNum) * 100))
      : null;

  return (
    <section id="results-checker" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            04 / 2027 Results & IReV Desk
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
            2027 IReV Results Checker & Form EC8A Audit
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Verify 2027 polling unit uploads on INEC IReV and audit Form EC8A tallies for over-voting.
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-2 border border-[#b45309] bg-[#fffbeb] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          2027 Polls Open Jan 16
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="border border-[#0d1b14] bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0d1b14]/15 pb-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-[#006b3f]" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-[#0d1b14]">
                Verify Polling Unit on 2027 IReV
              </h3>
            </div>
            <div className="flex border border-[#0d1b14]/25">
              <button
                type="button"
                aria-pressed={electionType === "presidential"}
                onClick={() => setElectionType("presidential")}
                className={`cursor-pointer px-3 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                  electionType === "presidential"
                    ? "bg-[#0d1b14] text-white"
                    : "bg-[#f4f3ee] text-slate-700 hover:bg-[#eae8e0]"
                }`}
              >
                Presidential
              </button>
              <button
                type="button"
                aria-pressed={electionType === "governorship"}
                onClick={() => setElectionType("governorship")}
                className={`cursor-pointer px-3 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                  electionType === "governorship"
                    ? "bg-[#0d1b14] text-white"
                    : "bg-[#f4f3ee] text-slate-700 hover:bg-[#eae8e0]"
                }`}
              >
                Governorship
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {savedUnit && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#006b3f] bg-emerald-50/70 px-4 py-3 text-xs">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006b3f]">
                    Saved Unit Loaded
                  </span>
                  <p className="font-bold text-[#0d1b14]">
                    {savedUnit.name} ({savedUnit.full_code})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPuCodeInput(savedUnit.full_code)}
                  className="cursor-pointer border border-[#006b3f] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#006b3f] hover:bg-[#006b3f] hover:text-white"
                >
                  Use Code
                </button>
              </div>
            )}

            <div>
              <label
                htmlFor="irev-pu-code"
                className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
              >
                Polling Unit INEC Code
              </label>
              <input
                id="irev-pu-code"
                type="text"
                value={puCodeInput}
                onChange={(e) => setPuCodeInput(e.target.value)}
                placeholder="e.g. 24/11/01/001 (or save a unit on /locator)"
                className="min-h-[44px] w-full border border-[#0d1b14]/30 bg-[#f4f3ee]/50 px-3.5 py-2 font-mono text-sm font-semibold text-[#0d1b14] placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:border-[#006b3f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#006b3f]/25"
              />
            </div>

            <div className="border border-dashed border-[#0d1b14]/25 bg-[#f4f3ee]/60 p-4 text-xs leading-relaxed text-slate-700">
              <p className="font-bold text-[#0d1b14]">
                2027 Live Portal Schedule
              </p>
              <p className="mt-1">
                Official {electionType === "presidential" ? "Presidential & National Assembly" : "Governorship & State Assembly"} polling begins{" "}
                <span className="font-semibold">
                  {electionType === "presidential"
                    ? "January 16, 2027"
                    : "February 6, 2027"}
                </span>
                . INEC uploads scanned Form EC8A sheets directly to IReV after counting closes at each polling unit.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://www.inecelectionresults.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#006b3f] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#033d27]"
              >
                Open INEC IReV Portal
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.yiaga.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0d1b14] bg-white px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-[#0d1b14] transition-colors hover:bg-[#0d1b14] hover:text-white"
              >
                Yiaga Africa PRVT
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-[#0d1b14]/15 pt-4">
              <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0d1b14]">
                <FileCheck2 className="h-4 w-4 text-[#006b3f]" aria-hidden="true" />
                Form EC8A Verification Checklist
              </p>
              <ul className="space-y-2">
                {EC8A_CHECKLIST.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#006b3f]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border border-[#0d1b14] bg-[#0d1b14] p-6 text-white lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-white/15 pb-4">
            <Calculator className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <h3 className="font-display text-lg font-extrabold text-white">
              Form EC8A Over-Voting Audit
            </h3>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            Enter the numbers posted on a polling unit Form EC8A to check if Total Votes Cast exceeds BVAS Accredited Voters under Electoral Act 2022.
          </p>

          <div className="mt-5 space-y-3.5">
            <div>
              <label
                htmlFor="ec8a-accredited"
                className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300"
              >
                BVAS Accredited Voters
              </label>
              <input
                id="ec8a-accredited"
                type="number"
                min={0}
                value={accredited}
                onChange={(e) => setAccredited(e.target.value)}
                placeholder="e.g. 420"
                className="min-h-[42px] w-full border border-white/25 bg-white/10 px-3 py-2 font-mono text-sm font-bold text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="ec8a-valid"
                  className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300"
                >
                  Total Valid Votes
                </label>
                <input
                  id="ec8a-valid"
                  type="number"
                  min={0}
                  value={validVotes}
                  onChange={(e) => setValidVotes(e.target.value)}
                  placeholder="e.g. 395"
                  className="min-h-[42px] w-full border border-white/25 bg-white/10 px-3 py-2 font-mono text-sm font-bold text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ec8a-rejected"
                  className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300"
                >
                  Rejected Ballots
                </label>
                <input
                  id="ec8a-rejected"
                  type="number"
                  min={0}
                  value={rejectedVotes}
                  onChange={(e) => setRejectedVotes(e.target.value)}
                  placeholder="e.g. 12"
                  className="min-h-[42px] w-full border border-white/25 bg-white/10 px-3 py-2 font-mono text-sm font-bold text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/15 pt-5">
            {!hasValidNumbers ? (
              <p className="font-mono text-xs text-slate-400">
                Enter all three counts above to run the arithmetic check.
              </p>
            ) : (
              <div
                className={`border p-4 ${
                  isOverVoting
                    ? "border-red-400 bg-red-950/60 text-red-100"
                    : "border-emerald-400 bg-emerald-950/60 text-emerald-100"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold uppercase">
                  <span className="flex items-center gap-1.5">
                    {isOverVoting ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-red-300" aria-hidden="true" />
                        Over-Voting Flagged
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                        Arithmetic Valid
                      </>
                    )}
                  </span>
                  {turnoutPct !== null && <span>{turnoutPct}% Cast</span>}
                </div>
                <p className="mt-2 font-mono text-sm font-bold text-white">
                  Total Cast: {totalCast?.toLocaleString()} / Accredited: {accNum?.toLocaleString()}
                </p>
                <p className="mt-1 text-xs opacity-90">
                  {isOverVoting
                    ? "Total votes cast exceeds BVAS accredited voters. Under Section 51 of the Electoral Act 2022, this unit is subject to cancellation and review."
                    : "Total votes cast is within BVAS accredited voter count."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
