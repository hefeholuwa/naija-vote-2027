"use client";

import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  Globe,
  Search,
  ShieldCheck,
  Vote,
} from "lucide-react";
import { CountdownBanner } from "@/components/CountdownBanner";
import { PollingUnitLocator } from "@/components/PollingUnitLocator";
import { VoterGuide } from "@/components/VoterGuide";
import { VoterReadinessQuiz } from "@/components/VoterReadinessQuiz";
import { LANGUAGES, LanguageCode, VOTER_CONTENT } from "@/data/voterEducation";

const CIVIC_LINKS = [
  {
    name: "INEC Official Website",
    tag: "OFFICIAL",
    url: "https://www.inecnigeria.org/",
    description: "Official timetable, guidelines, and press releases.",
  },
  {
    name: "INEC Result Viewing (IReV)",
    tag: "RESULTS",
    url: "https://www.inecelectionresults.ng/",
    description: "Official portal for polling unit Form EC8A uploads.",
  },
  {
    name: "Yiaga Africa",
    tag: "OBSERVATION",
    url: "https://www.yiaga.org/",
    description: "Independent citizen election observation and PRVT data.",
  },
  {
    name: "BudgIT Nigeria",
    tag: "TRANSPARENCY",
    url: "https://budgit.org/",
    description: "Public accountability and civic data transparency.",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<LanguageCode>("en");
  const [heroSearch, setHeroSearch] = useState<string>("");
  const [externalQuery, setExternalQuery] = useState<string>("");
  const content = VOTER_CONTENT[lang];

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      setExternalQuery(heroSearch.trim());
    }
    const locatorEl = document.getElementById("locator");
    if (locatorEl) {
      locatorEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#006b3f] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <CountdownBanner
        title={content.countdownTitle}
        presidentialLabel={content.presidentialLabel}
        governorshipLabel={content.governorshipLabel}
        variant="ticker"
      />

      <header className="sticky top-0 z-30 border-b border-[#0d1b14]/15 bg-[#f4f3ee]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f] focus-visible:ring-offset-2"
            >
              <div className="flex h-10 w-10 items-center justify-center bg-[#006b3f] text-white">
                <Vote className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-display block text-lg font-extrabold tracking-tight text-[#0d1b14]">
                  NAIJAVOTE 2027
                </span>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-[#006b3f]">
                  Non-Partisan Civic Desk
                </span>
              </div>
            </a>

            <nav
              aria-label="Primary sections"
              className="hidden lg:flex items-center gap-1"
            >
              <a
                href="#locator"
                className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors hover:bg-[#eae8e0] hover:text-[#0d1b14]"
              >
                01. Locator
              </a>
              <a
                href="#voting-guide"
                className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors hover:bg-[#eae8e0] hover:text-[#0d1b14]"
              >
                02. Playbook
              </a>
              <a
                href="#readiness-check"
                className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors hover:bg-[#eae8e0] hover:text-[#0d1b14]"
              >
                03. Readiness Audit
              </a>
            </nav>
          </div>

          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label="Language selector"
          >
            <Globe
              className="mr-1.5 hidden h-4 w-4 text-slate-500 sm:block"
              aria-hidden="true"
            />
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLang(item.code)}
                  className={`min-h-[34px] cursor-pointer border px-2.5 py-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f] ${
                    active
                      ? "border-[#0d1b14] bg-[#0d1b14] text-white"
                      : "border-[#0d1b14]/20 bg-white text-slate-800 hover:border-[#0d1b14] hover:bg-[#eae8e0]"
                  }`}
                >
                  {item.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <section className="architectural-grid border-b border-[#0d1b14]/15 bg-[#eae8e0]/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-[#006b3f]/30 bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.heroBadge}</span>
            </div>

            <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.04] tracking-tight text-[#0d1b14] sm:text-5xl lg:text-[56px]">
              {content.heroTitle}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
              {content.heroSubtitle}
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-stretch"
            >
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Jump straight to a polling unit (e.g. Alausa, Wuse, 24/11/01/001)"
                  aria-label="Quick polling unit search"
                  className="min-h-[48px] w-full border border-[#0d1b14] bg-white pl-10 pr-4 text-sm font-medium text-[#0d1b14] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#006b3f]"
                />
              </div>
              <button
                type="submit"
                className="min-h-[48px] cursor-pointer bg-[#006b3f] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#033d27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d1b14]"
              >
                Locate Unit
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <a
                href="#voting-guide"
                className="underline decoration-[#006b3f]/50 underline-offset-4 hover:text-[#006b3f]"
              >
                {content.guideTitle}
              </a>
              <span className="text-slate-400">/</span>
              <a
                href="#readiness-check"
                className="underline decoration-[#006b3f]/50 underline-offset-4 hover:text-[#006b3f]"
              >
                2027 Voter Readiness Audit
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <CountdownBanner
              title={content.countdownTitle}
              presidentialLabel={content.presidentialLabel}
              governorshipLabel={content.governorshipLabel}
              variant="dossier"
            />
          </div>
        </div>
      </section>

      <main
        id="main-content"
        className="mx-auto w-full max-w-7xl flex-1 space-y-14 px-4 py-10 sm:px-6 lg:py-12"
      >
        <PollingUnitLocator
          title={content.locatorTitle}
          subtitle={content.locatorSubtitle}
          externalQuery={externalQuery}
        />

        <VoterGuide content={content} />

        <VoterReadinessQuiz />
      </main>

      <footer className="border-t-2 border-[#0d1b14] bg-[#0d1b14] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                Primary Sources
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-white">
                Verified Civic & Official Resources
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Always cross-check official election updates on inecnigeria.org.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CIVIC_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-white/15 bg-white/5 p-4 transition-colors hover:border-emerald-400 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-widest text-emerald-300">
                      {link.tag}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold text-white group-hover:text-emerald-300">
                    {link.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {link.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              NaijaVote 2027 is an independent, non-partisan civic education tool. It is not affiliated with INEC or any political party.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              Nigeria 2027 · Civic Transparency
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
