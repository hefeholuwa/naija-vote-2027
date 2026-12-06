"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck, RotateCcw, AlertCircle } from "lucide-react";

interface Question {
  id: string;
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

  return (
    <section
      id="readiness-check"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardCheck
              className="h-5 w-5 text-[#006b3f]"
              aria-hidden="true"
            />
            2027 Voter Readiness Check
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Answer 5 quick questions to check your PVC and election day
            preparedness.
          </p>
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Check
          </button>
        )}
      </div>

      <div className="space-y-5">
        {QUESTIONS.map((q) => {
          const selectedIdx = answers[q.id];
          const selectedOpt =
            selectedIdx !== undefined ? q.options[selectedIdx] : null;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <p className="text-sm font-bold text-slate-900">{q.prompt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {q.options.map((opt, idx) => {
                  const isSelected = selectedIdx === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold text-left transition-colors ${
                        isSelected
                          ? opt.ready
                            ? "border-[#006b3f] bg-[#006b3f] text-white"
                            : "border-amber-600 bg-amber-600 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {selectedOpt && (
                <div
                  className={`mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-xs ${
                    selectedOpt.ready
                      ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                      : "bg-amber-50 text-amber-900 border border-amber-200"
                  }`}
                >
                  {selectedOpt.ready ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#006b3f]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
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

      {answeredCount === QUESTIONS.length && (
        <div className="mt-5 rounded-xl border border-[#006b3f]/30 bg-emerald-50/80 p-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900">
              Readiness Score: {readyCount} / {QUESTIONS.length}
            </p>
            <p className="text-xs text-slate-700">
              {readyCount === QUESTIONS.length
                ? "You are set for election day. Double-check your saved polling unit code before January 16, 2027."
                : "Review the amber action items above before election week."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
