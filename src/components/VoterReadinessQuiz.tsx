"use client";

import { useState } from "react";
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Circle,
  RotateCcw,
} from "lucide-react";

interface Question {
  id: string;
  shortLabel: string;
  prompt: string;
  options: Array<{
    label: string;
    ready: boolean;
    feedback: string;
  }>;
}

const QUESTIONS: Question[] = [
  {
    id: "pvc",
    shortLabel: "Original PVC",
    prompt: "1. Do you have your physical, original Permanent Voter Card (PVC)?",
    options: [
      {
        label: "Yes, I have my original PVC",
        ready: true,
        feedback: "Great. Keep it safe and bring it to your polling unit.",
      },
      {
        label: "No, only a temporary slip or photocopy",
        ready: false,
        feedback:
          "Temporary slips and photocopies are not accepted on election day. Visit your LGA INEC office to collect your PVC.",
      },
      {
        label: "Not yet registered",
        ready: false,
        feedback:
          "Register during INEC Continuous Voter Registration at cvr.inecnigeria.org if you are 18 or older.",
      },
    ],
  },
  {
    id: "transfer",
    shortLabel: "Polling Unit Proximity",
    prompt: "2. Do you still live near the polling unit where you registered?",
    options: [
      {
        label: "Yes, I can reach my registered unit easily",
        ready: true,
        feedback: "Confirmed. Use the locator above to bookmark your unit code.",
      },
      {
        label: "No, I moved to a new area or state",
        ready: false,
        feedback:
          "Apply for a voter transfer on cvr.inecnigeria.org rather than registering a second time.",
      },
    ],
  },
  {
    id: "hours",
    shortLabel: "Voting Window",
    prompt: "3. When do accreditation and voting run on election day?",
    options: [
      {
        label: "8:30 AM to 2:30 PM concurrently",
        ready: true,
        feedback:
          "Correct. Anyone already in the queue before 2:30 PM is entitled to vote.",
      },
      {
        label: "6:00 AM to 6:00 PM",
        ready: false,
        feedback:
          "Polls officially open at 8:30 AM and close to new arrivals at 2:30 PM.",
      },
    ],
  },
  {
    id: "bvas",
    shortLabel: "BVAS Accreditation",
    prompt: "4. How does INEC verify voters at the polling unit?",
    options: [
      {
        label: "BVAS fingerprint or facial scan with your PVC",
        ready: true,
        feedback:
          "Correct. The Bimodal Voter Accreditation System verifies your PVC before you receive ballot papers.",
      },
      {
        label: "National ID card or driver's license",
        ready: false,
        feedback:
          "Only your original PVC is accepted for BVAS accreditation at the polling unit.",
      },
    ],
  },
  {
    id: "results",
    shortLabel: "IReV Verification",
    prompt: "5. Where can you verify official polling unit result sheets (Form EC8A)?",
    options: [
      {
        label: "On the INEC Result Viewing portal (IReV)",
        ready: true,
        feedback:
          "Correct. Compare posted polling unit results against uploads on inecelectionresults.ng.",
      },
      {
        label: "Any viral social media post",
        ready: false,
        feedback:
          "Always verify results on official INEC IReV uploads or trusted observation desks like Yiaga Africa.",
      },
    ],
  },
];

export function VoterReadinessQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const readyCount = QUESTIONS.reduce((acc, q) => {
    const idx = answers[q.id];
    if (idx === undefined) return acc;
    return acc + (q.options[idx]?.ready ? 1 : 0);
  }, 0);
  const progressPct = Math.round((answeredCount / QUESTIONS.length) * 100);
  const isComplete = answeredCount === QUESTIONS.length;

  return (
    <section id="readiness-check" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            03 / Pre-Election Self-Audit
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
            2027 Voter Readiness Check
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Verify your PVC status, BVAS knowledge, and election day rules in 60 seconds.
          </p>
        </div>

        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 border border-[#0d1b14] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0d1b14] transition-colors hover:bg-[#0d1b14] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Audit
          </button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-8">
          {QUESTIONS.map((q) => {
            const selectedIdx = answers[q.id];
            const selectedOpt =
              selectedIdx !== undefined ? q.options[selectedIdx] : null;

            return (
              <div
                key={q.id}
                className="border border-[#0d1b14]/20 bg-white p-5"
              >
                <p className="font-display text-base font-bold text-[#0d1b14]">
                  {q.prompt}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {q.options.map((opt, idx) => {
                    const isSelected = selectedIdx === idx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                        }
                        className={`min-h-[40px] cursor-pointer border px-3.5 py-2 text-left text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f] ${
                          isSelected
                            ? opt.ready
                              ? "border-[#006b3f] bg-[#006b3f] text-white"
                              : "border-[#b45309] bg-[#b45309] text-white"
                            : "border-[#0d1b14]/25 bg-[#f4f3ee] text-[#0d1b14] hover:border-[#0d1b14] hover:bg-[#eae8e0]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {selectedOpt && (
                  <div
                    className={`mt-3.5 flex items-start gap-2.5 border-l-4 px-3.5 py-2.5 text-xs leading-relaxed ${
                      selectedOpt.ready
                        ? "border-[#006b3f] bg-emerald-50 text-emerald-950"
                        : "border-[#b45309] bg-amber-50 text-amber-950"
                    }`}
                  >
                    {selectedOpt.ready ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#006b3f]"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{selectedOpt.feedback}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <aside className="border border-[#0d1b14] bg-white lg:sticky lg:top-20 lg:col-span-4">
          <div className="border-b border-[#0d1b14] bg-[#0d1b14] px-5 py-4 text-white">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300">
              Live Scorecard
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-4xl font-extrabold tabular-nums">
                {readyCount}
                <span className="text-xl text-slate-400">/{QUESTIONS.length}</span>
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                {progressPct}% Checked
              </span>
            </div>
            <div
              className="mt-3 h-1.5 w-full bg-white/15"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Quiz completion progress"
            >
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-[#0d1b14]/10 px-5 py-2">
            {QUESTIONS.map((q) => {
              const selectedIdx = answers[q.id];
              const selectedOpt =
                selectedIdx !== undefined ? q.options[selectedIdx] : null;
              return (
                <li
                  key={q.id}
                  className="flex items-center justify-between gap-2 py-3 text-xs"
                >
                  <span className="font-semibold text-[#0d1b14]">
                    {q.shortLabel}
                  </span>
                  {selectedOpt ? (
                    selectedOpt.ready ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#006b3f]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        READY
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#b45309]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        ACTION
                      </span>
                    )
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Circle className="h-3 w-3" aria-hidden="true" />
                      PENDING
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          {isComplete && (
            <div className="border-t border-[#0d1b14]/15 bg-[#eae8e0]/60 p-5">
              <div className="flex items-start gap-2.5">
                <Award
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    readyCount === QUESTIONS.length
                      ? "text-[#006b3f]"
                      : "text-[#b45309]"
                  }`}
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[#0d1b14]">
                  {readyCount === QUESTIONS.length
                    ? "All 5 checks passed. Save your polling unit pass above and keep your original PVC ready."
                    : "Review the ACTION items on the left so nothing stops you from voting on election day."}
                </p>
              </div>
              <a
                href="#locator"
                className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center bg-[#006b3f] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#033d27]"
              >
                Open Polling Locator
              </a>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
