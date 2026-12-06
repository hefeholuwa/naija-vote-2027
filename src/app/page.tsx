"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  BookOpen,
  BookmarkCheck,
  ClipboardCheck,
  Flag,
  MapPin,
  Radio,
  Search,
  ShieldCheck,
} from "lucide-react";
import { CountdownBanner } from "@/components/CountdownBanner";
import type { InecPollingUnit } from "@/components/PollingUnitLocator";
import { useCivic } from "@/context/CivicContext";

const STORAGE_KEY = "naijavote_saved_pu_v2";

const WORKSPACE_MODULES = [
  {
    index: "01",
    href: "/locator",
    title: "Polling Unit Locator & Ballot Preview",
    description:
      "Search 176,846 INEC polling units across 37 states, save your Digital Voter Pass, and preview your Jan 16 and Feb 6 ballots.",
    icon: MapPin,
    cta: "Open Locator",
  },
  {
    index: "02",
    href: "/guide",
    title: "Election Day Playbook & Rights",
    description:
      "Step-by-step BVAS accreditation guide, PVC essentials, and your legal rights at the polling unit in 5 Nigerian languages.",
    icon: BookOpen,
    cta: "Read Playbook",
  },
  {
    index: "03",
    href: "/readiness",
    title: "2027 Voter Readiness Audit",
    description:
      "Complete a 5-point self-check on your PVC status, BVAS rules, and polling hours with a live readiness scorecard.",
    icon: ClipboardCheck,
    cta: "Start Audit",
  },
  {
    index: "04",
    href: "/results",
    title: "IReV Results & Unit Pulse",
    description:
      "Verify polling unit uploads on 2027 IReV, audit Form EC8A tallies for over-voting, and post live polling unit check-ins.",
    icon: Activity,
    cta: "Check Results",
  },
  {
    index: "05",
    href: "/situation-room",
    title: "2027 Election Situation Room",
    description:
      "Watch live Channels TV and Arise News streams, track the Nigeria news wire, and inspect the 37-state anomaly radar.",
    icon: Radio,
    cta: "Open Situation Room",
  },
  {
    index: "06",
    href: "/parties",
    title: "Registered Political Parties",
    description:
      "Browse registered Nigerian political parties, acronyms, national leadership, and 2027 candidate positions.",
    icon: Flag,
    cta: "View Parties",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { content } = useCivic();
  const [heroSearch, setHeroSearch] = useState<string>("");
  const [savedUnit, setSavedUnit] = useState<InecPollingUnit | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedUnit(JSON.parse(raw) as InecPollingUnit);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    router.push(q ? `/locator?q=${encodeURIComponent(q)}` : "/locator");
  };

  return (
    <div>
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
                  placeholder="Search a polling unit (e.g. Alausa, Wuse, 24/11/01/001)"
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
              <Link
                href="/guide"
                className="underline decoration-[#006b3f]/50 underline-offset-4 hover:text-[#006b3f]"
              >
                {content.guideTitle}
              </Link>
              <span className="text-slate-400">/</span>
              <Link
                href="/readiness"
                className="underline decoration-[#006b3f]/50 underline-offset-4 hover:text-[#006b3f]"
              >
                2027 Voter Readiness Audit
              </Link>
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

      <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:py-12">
        {savedUnit && (
          <section className="flex flex-col gap-4 border-2 border-[#006b3f] bg-[#033d27] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  Your Saved Polling Unit
                </span>
                <span className="font-mono text-xs font-bold text-white">
                  {savedUnit.full_code}
                </span>
              </div>
              <p className="font-display mt-1 text-xl font-extrabold">
                {savedUnit.name}
              </p>
              <p className="text-xs text-emerald-100/85">
                Ward: {savedUnit.ward_name} · {savedUnit.lga_name}, {savedUnit.state_name}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Link
                href="/locator"
                className="inline-flex min-h-[40px] items-center justify-center bg-white px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#033d27] hover:bg-emerald-50"
              >
                View Pass & Ballot
              </Link>
              <Link
                href="/results"
                className="inline-flex min-h-[40px] items-center justify-center border border-white/30 px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
              >
                2027 IReV & Audit
              </Link>
            </div>
          </section>
        )}

        <section>
          <div className="mb-6 border-b-2 border-[#0d1b14] pb-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
              Civic Tools Directory
            </p>
            <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
              Choose a Workspace
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WORKSPACE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className="group flex flex-col justify-between border border-[#0d1b14]/25 bg-white p-6 transition-colors hover:border-[#0d1b14] hover:bg-[#eae8e0]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="font-mono text-xs font-bold text-[#006b3f]">
                        {mod.index}
                      </span>
                      <Icon
                        className="h-5 w-5 text-slate-500 transition-colors group-hover:text-[#006b3f]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-extrabold tracking-tight text-[#0d1b14]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#006b3f]">
                    <span>{mod.cta}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
