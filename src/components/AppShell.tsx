"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe, Vote } from "lucide-react";
import { CountdownBanner } from "@/components/CountdownBanner";
import { GlobalCommandPalette } from "@/components/GlobalCommandPalette";
import { OfflinePwaRegister } from "@/components/OfflinePwaRegister";
import { useCivic } from "@/context/CivicContext";
import { LANGUAGES } from "@/data/voterEducation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/locator", label: "Locator" },
  { href: "/guide", label: "Playbook" },
  { href: "/readiness", label: "Readiness" },
  { href: "/results", label: "Results & Pulse" },
  { href: "/situation-room", label: "Situation Room" },
  { href: "/parties", label: "Parties" },
];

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

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, content } = useCivic();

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
          <div className="flex items-center gap-6">
            <Link
              href="/"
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
            </Link>

            <nav aria-label="Primary pages" className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "bg-[#0d1b14] text-white"
                        : "text-slate-700 hover:bg-[#eae8e0] hover:text-[#0d1b14]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label="Language selector"
          >
            <GlobalCommandPalette />
            <OfflinePwaRegister />
            <Globe
              className="mr-1 hidden h-4 w-4 text-slate-500 sm:block"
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

        <nav
          aria-label="Mobile page navigation"
          className="flex gap-1 overflow-x-auto border-t border-[#0d1b14]/10 px-4 py-2 lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-[#0d1b14] text-white"
                    : "bg-white text-slate-700 hover:bg-[#eae8e0]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <div id="main-content" className="flex-1">
        {children}
      </div>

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
