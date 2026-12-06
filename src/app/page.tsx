"use client";

import { useState } from "react";
import { ExternalLink, Globe, Vote } from "lucide-react";
import { CountdownBanner } from "@/components/CountdownBanner";
import { PollingUnitLocator } from "@/components/PollingUnitLocator";
import { VoterGuide } from "@/components/VoterGuide";
import { VoterReadinessQuiz } from "@/components/VoterReadinessQuiz";
import { LANGUAGES, LanguageCode, VOTER_CONTENT } from "@/data/voterEducation";

const CIVIC_LINKS = [
  {
    name: "INEC Official Website",
    url: "https://www.inecnigeria.org/",
    description: "Official timetable, guidelines, and press releases.",
  },
  {
    name: "INEC Result Viewing (IReV)",
    url: "https://www.inecelectionresults.ng/",
    description: "Official portal for polling unit Form EC8A uploads.",
  },
  {
    name: "Yiaga Africa",
    url: "https://www.yiaga.org/",
    description: "Independent citizen election observation and PRVT data.",
  },
  {
    name: "BudgIT Nigeria",
    url: "https://budgit.org/",
    description: "Public accountability and civic data transparency.",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<LanguageCode>("en");
  const content = VOTER_CONTENT[lang];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#006b3f] text-white">
              <Vote className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-slate-900">
                NaijaVote 2027
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                Non-Partisan Civic Tool
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Language selector">
            <Globe className="h-4 w-4 text-slate-500 mr-1 hidden sm:block" aria-hidden="true" />
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#006b3f] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {item.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-[#006b3f] to-[#004d2d] p-6 sm:p-10 text-white shadow-md">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-50">
            {content.heroBadge}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {content.heroTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-emerald-50/90">
            {content.heroSubtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#locator"
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#004d2d] hover:bg-emerald-50 transition-colors"
            >
              {content.locatorTitle}
            </a>
            <a
              href="#voting-guide"
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              {content.guideTitle}
            </a>
          </div>
        </section>

        <CountdownBanner
          title={content.countdownTitle}
          presidentialLabel={content.presidentialLabel}
          governorshipLabel={content.governorshipLabel}
        />

        <PollingUnitLocator
          title={content.locatorTitle}
          subtitle={content.locatorSubtitle}
        />

        <VoterGuide content={content} />

        <VoterReadinessQuiz />

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Verified Civic & Official Resources
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CIVIC_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#006b3f]/40 hover:bg-emerald-50/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#006b3f]">
                    {link.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#006b3f]" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs text-slate-600">
                  {link.description}
                </p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            NaijaVote 2027 is an independent, non-partisan civic education
            prototype. It is not affiliated with INEC or any political party.
          </p>
          <p>Always verify official updates on inecnigeria.org.</p>
        </div>
      </footer>
    </div>
  );
}
