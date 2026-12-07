"use client";

import {
  AlertOctagon,
  CheckCircle2,
  ExternalLink,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";

const MYTH_VS_FACT = [
  {
    myth: "You can vote with a temporary voter slip, NIN, or photocopy of your PVC.",
    fact: "False. Only your original, physical Permanent Voter Card (PVC) is accepted for BVAS accreditation at the polling unit.",
  },
  {
    myth: "Anyone in the queue at 2:30 PM will be turned away when polls close.",
    fact: "False. Polls close to new arrivals at 2:30 PM, but every voter already in the queue before 2:30 PM is legally entitled to be accredited and vote.",
  },
  {
    myth: "If you moved to a new state, you should register again for a second PVC.",
    fact: "False. Double registration is an electoral offense. Use INEC Voter Transfer on cvr.inecnigeria.org instead.",
  },
  {
    myth: "Viral social media tallies are official as soon as counting finishes.",
    fact: "False. Always cross-check polling unit Form EC8A sheets directly on INEC IReV (inecelectionresults.ng) or Yiaga Africa.",
  },
];

const FACT_CHECK_DESKS = [
  { name: "Dubawa Nigeria", url: "https://dubawa.org/" },
  { name: "Africa Check", url: "https://africacheck.org/" },
  { name: "FactCheckHub", url: "https://factcheckhub.com/" },
  { name: "INEC Official Updates", url: "https://www.inecnigeria.org/" },
];

const HELPLINES = [
  {
    agency: "INEC Citizen Contact Centre (ICCC)",
    contact: "iccc@inecnigeria.org",
    detail: "Official INEC desk for PVC collection, transfer, and polling unit inquiries.",
    url: "https://www.inecnigeria.org/",
  },
  {
    agency: "INEC CVR & Voter Verification",
    contact: "cvr.inecnigeria.org",
    detail: "Online portal for voter registration, PVC replacement, and transfer requests.",
    url: "https://cvr.inecnigeria.org/",
  },
  {
    agency: "Yiaga Africa Watching The Vote",
    contact: "yiaga.org",
    detail: "Independent citizen observation desk tracking polling unit incidents and PRVT.",
    url: "https://www.yiaga.org/",
  },
  {
    agency: "Nigeria National Emergency",
    contact: "112 (Toll-Free)",
    detail: "National emergency response line for urgent election-day security incidents.",
    url: "https://www.inecnigeria.org/",
  },
];

export function FactCheckAndHelpline() {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-12">
      <section className="border border-[#0d1b14] bg-white p-6 lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#0d1b14]/15 pb-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#b45309]">
              Misinformation Buster
            </p>
            <h2 className="font-display mt-1 flex items-center gap-2 text-xl font-extrabold text-[#0d1b14]">
              <ShieldCheck className="h-5 w-5 text-[#006b3f]" aria-hidden="true" />
              Election Rumor & Fact-Check Desk
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {MYTH_VS_FACT.map((item, idx) => (
            <div
              key={idx}
              className="border border-[#0d1b14]/15 bg-[#f4f3ee]/50 p-4 text-xs"
            >
              <p className="flex items-start gap-2 font-bold text-[#b45309]">
                <AlertOctagon
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Rumor: {item.myth}</span>
              </p>
              <p className="mt-2 flex items-start gap-2 leading-relaxed text-[#0d1b14]">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#006b3f]"
                  aria-hidden="true"
                />
                <span>{item.fact}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#0d1b14]/15 pt-4">
          {FACT_CHECK_DESKS.map((desk) => (
            <a
              key={desk.name}
              href={desk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#0d1b14]/25 bg-[#f4f3ee] px-3 py-1.5 font-mono text-[11px] font-bold text-[#0d1b14] hover:border-[#006b3f] hover:bg-[#006b3f] hover:text-white"
            >
              {desk.name}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section className="border border-[#0d1b14] bg-[#0d1b14] p-6 text-white lg:col-span-5">
        <div className="mb-5 border-b border-white/15 pb-3">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
            Official Channels
          </p>
          <h2 className="font-display mt-1 flex items-center gap-2 text-xl font-extrabold text-white">
            <PhoneCall className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            INEC & Election Helplines
          </h2>
        </div>

        <div className="space-y-3">
          {HELPLINES.map((line) => (
            <a
              key={line.agency}
              href={line.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-white/15 bg-white/5 p-4 transition-colors hover:border-emerald-400 hover:bg-white/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-white">
                  {line.agency}
                </span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 font-mono text-xs font-bold text-emerald-300">
                {line.contact}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {line.detail}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
