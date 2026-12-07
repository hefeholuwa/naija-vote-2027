"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, ExternalLink } from "lucide-react";

interface PvcScenario {
  id: string;
  label: string;
  summary: string;
  steps: string[];
  actionLabel: string;
  actionUrl: string;
}

const SCENARIOS: PvcScenario[] = [
  {
    id: "new",
    label: "Just Turned 18 (First-Time Voter)",
    summary:
      "You must register once during INEC Continuous Voter Registration (CVR) before you can collect a PVC.",
    steps: [
      "Pre-register online at cvr.inecnigeria.org with your basic personal details and preferred polling unit.",
      "Book an appointment and visit your Local Government Area INEC office for biometric capture (fingerprints and photo).",
      "Keep your registration slip safely and return to the same LGA office when INEC announces PVC collection.",
    ],
    actionLabel: "Open INEC CVR Portal",
    actionUrl: "https://cvr.inecnigeria.org/",
  },
  {
    id: "transfer",
    label: "Moved to a New Area or State",
    summary:
      "Never register a second time — double registration is an electoral offense and invalidates your record.",
    steps: [
      "Log in to cvr.inecnigeria.org and select Voter Transfer.",
      "Choose your new State, LGA, Ward, and closest Polling Unit.",
      "Complete the biometric verification step at your new LGA INEC office to pick up your updated PVC.",
    ],
    actionLabel: "Start Voter Transfer",
    actionUrl: "https://cvr.inecnigeria.org/",
  },
  {
    id: "lost",
    label: "Lost or Damaged PVC",
    summary:
      "Temporary slips and photocopies are not accepted for BVAS accreditation on election day.",
    steps: [
      "Apply for a PVC Replacement on cvr.inecnigeria.org during the active CVR window.",
      "If your card was lost, obtain a police extract or sworn affidavit if requested at the LGA office.",
      "Visit your LGA INEC office for biometric verification and collect your reprinted physical PVC.",
    ],
    actionLabel: "Request Replacement",
    actionUrl: "https://cvr.inecnigeria.org/",
  },
  {
    id: "correction",
    label: "Name, Photo, or Date Misspelled",
    summary:
      "Small errors on your voter record can be corrected before INEC closes the register.",
    steps: [
      "Log in to cvr.inecnigeria.org and choose Update / Correction of Details.",
      "Upload supporting identification showing the correct spelling or date of birth.",
      "Visit your LGA INEC office to confirm the update and collect the corrected PVC.",
    ],
    actionLabel: "Update Voter Details",
    actionUrl: "https://cvr.inecnigeria.org/",
  },
];

export function PvcTroubleshooter() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const active = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  return (
    <section
      id="pvc-troubleshooter"
      className="border border-[#0d1b14] bg-white p-6 sm:p-8"
    >
      <div className="mb-5 border-b border-[#0d1b14]/15 pb-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
          Interactive PVC Troubleshooter
        </p>
        <h2 className="font-display mt-1 flex items-center gap-2 text-2xl font-extrabold text-[#0d1b14]">
          <CreditCard className="h-5 w-5 text-[#006b3f]" aria-hidden="true" />
          What Is Your Current PVC Status?
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pick your situation below to see the exact INEC steps you need before 2027.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {SCENARIOS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[40px] cursor-pointer border px-3.5 py-2 text-xs font-bold transition-colors ${
                isSelected
                  ? "border-[#0d1b14] bg-[#0d1b14] text-white"
                  : "border-[#0d1b14]/25 bg-[#f4f3ee] text-[#0d1b14] hover:bg-[#eae8e0]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="border-l-4 border-[#006b3f] bg-[#f4f3ee]/70 p-5">
        <p className="text-sm font-bold text-[#0d1b14]">{active.summary}</p>
        <ol className="mt-4 space-y-2.5">
          {active.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#006b3f]"
                aria-hidden="true"
              />
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <a
          href={active.actionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[40px] items-center gap-2 bg-[#006b3f] px-4 py-2 font-mono text-xs font-bold uppercase text-white hover:bg-[#033d27]"
        >
          {active.actionLabel}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
