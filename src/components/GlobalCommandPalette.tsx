"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  BookOpen,
  ClipboardCheck,
  Command,
  Flag,
  MapPin,
  Radio,
  Search,
  X,
} from "lucide-react";
import type { InecPollingUnit } from "@/components/PollingUnitLocator";

const QUICK_PAGES = [
  { label: "Polling Unit Locator", href: "/locator", icon: MapPin },
  { label: "Election Day Playbook", href: "/guide", icon: BookOpen },
  { label: "2027 Readiness Audit", href: "/readiness", icon: ClipboardCheck },
  { label: "IReV Results & Unit Pulse", href: "/results", icon: Activity },
  { label: "2027 Situation Room", href: "/situation-room", icon: Radio },
  { label: "Political Parties Directory", href: "/parties", icon: Flag },
];

const ALL_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi",
  "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo",
  "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

const MAJOR_PARTIES = [
  { acronym: "A", name: "Accord" },
  { acronym: "AA", name: "Action Alliance" },
  { acronym: "AAC", name: "African Action Congress" },
  { acronym: "ADC", name: "African Democratic Congress" },
  { acronym: "ADP", name: "Action Democratic Party" },
  { acronym: "APC", name: "All Progressives Congress" },
  { acronym: "APGA", name: "All Progressives Grand Alliance" },
  { acronym: "LP", name: "Labour Party" },
  { acronym: "NNPP", name: "New Nigeria Peoples Party" },
  { acronym: "PDP", name: "Peoples Democratic Party" },
  { acronym: "SDP", name: "Social Democratic Party" },
  { acronym: "YPP", name: "Young Progressives Party" },
];

export function GlobalCommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [unitResults, setUnitResults] = useState<InecPollingUnit[]>([]);
  const [searchingUnits, setSearchingUnits] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
      setUnitResults([]);
    }
  }, [open]);

  useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 2) {
      setUnitResults([]);
      setSearchingUnits(false);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      setSearchingUnits(true);
      fetch(`/api/polling-units?q=${encodeURIComponent(q)}&limit=5`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { items?: InecPollingUnit[] } | null) => {
          if (!cancelled) {
            setUnitResults(Array.isArray(data?.items) ? data.items : []);
            setSearchingUnits(false);
          }
        })
        .catch(() => {
          if (!cancelled) setSearchingUnits(false);
        });
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, query]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const q = query.trim().toLowerCase();
  const matchedPages = q
    ? QUICK_PAGES.filter((p) => p.label.toLowerCase().includes(q))
    : QUICK_PAGES;
  const matchedStates = q
    ? ALL_STATES.filter((s) => s.toLowerCase().includes(q)).slice(0, 6)
    : [];
  const matchedParties = q
    ? MAJOR_PARTIES.filter(
        (p) =>
          p.acronym.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q),
      ).slice(0, 6)
    : [];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick search"
        className="inline-flex min-h-[34px] cursor-pointer items-center gap-2 border border-[#0d1b14]/25 bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#0d1b14] transition-colors hover:border-[#0d1b14] hover:bg-[#eae8e0]"
      >
        <Search className="h-3.5 w-3.5 text-[#006b3f]" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden border border-slate-300 bg-[#f4f3ee] px-1 py-0.5 text-[10px] font-bold text-slate-600 md:inline-flex items-center gap-0.5">
          <Command className="h-2.5 w-2.5" aria-hidden="true" />K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0d1b14]/70 p-4 pt-16 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation and search"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl border-2 border-[#0d1b14] bg-[#f4f3ee] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-[#0d1b14] bg-white px-4 py-3">
              <Search className="h-4 w-4 text-[#006b3f]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, state (Lagos), party (APC), or INEC code (24/11/01/001)"
                className="flex-1 bg-transparent text-sm font-medium text-[#0d1b14] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="cursor-pointer p-1 text-slate-500 hover:text-[#0d1b14]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[65vh] divide-y divide-[#0d1b14]/15 overflow-y-auto">
              {matchedPages.length > 0 && (
                <div className="p-3">
                  <p className="mb-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Workspaces
                  </p>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {matchedPages.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.href}
                          type="button"
                          onClick={() => navigate(item.href)}
                          className="flex cursor-pointer items-center gap-2.5 border border-transparent px-2.5 py-2 text-left text-xs font-bold text-[#0d1b14] hover:border-[#0d1b14]/20 hover:bg-white"
                        >
                          <Icon
                            className="h-4 w-4 text-[#006b3f]"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {matchedStates.length > 0 && (
                <div className="p-3">
                  <p className="mb-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    States (Open in Locator)
                  </p>
                  <div className="flex flex-wrap gap-1.5 px-2">
                    {matchedStates.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          navigate(`/locator?q=${encodeURIComponent(st)}`)
                        }
                        className="cursor-pointer border border-[#0d1b14]/25 bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#0d1b14] hover:border-[#006b3f] hover:bg-[#006b3f] hover:text-white"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedParties.length > 0 && (
                <div className="p-3">
                  <p className="mb-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Political Parties
                  </p>
                  <div className="space-y-1">
                    {matchedParties.map((p) => (
                      <button
                        key={p.acronym}
                        type="button"
                        onClick={() =>
                          navigate(`/parties/${encodeURIComponent(p.acronym)}`)
                        }
                        className="flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-xs hover:bg-white"
                      >
                        <span className="font-bold text-[#0d1b14]">
                          {p.name}
                        </span>
                        <span className="bg-[#033d27] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          {p.acronym}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.length >= 2 && (
                <div className="p-3">
                  <p className="mb-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {searchingUnits
                      ? "Searching 176,846 Polling Units..."
                      : "Matching Polling Units"}
                  </p>
                  {unitResults.length === 0 && !searchingUnits ? (
                    <p className="px-2 text-xs text-slate-500">
                      No direct polling unit matches.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {unitResults.map((pu) => (
                        <button
                          key={pu.full_code}
                          type="button"
                          onClick={() =>
                            navigate(
                              `/locator?q=${encodeURIComponent(pu.full_code)}`,
                            )
                          }
                          className="block w-full cursor-pointer border border-transparent px-2.5 py-2 text-left text-xs hover:border-[#0d1b14]/20 hover:bg-white"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#0d1b14]">
                              {pu.name}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-[#006b3f]">
                              {pu.full_code}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600">
                            {pu.ward_name} · {pu.lga_name}, {pu.state_name}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
