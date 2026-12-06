"use client";

import { useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  MapPin,
  Search,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import { BallotPreview } from "@/components/BallotPreview";
import {
  buildWhatsAppShareUrl,
  downloadVoterPassPng,
} from "@/lib/voterPassCanvas";

interface GeoOption {
  code: string;
  name: string;
}

export interface InecPollingUnit {
  code: string;
  name: string;
  location: string;
  full_code: string;
  portal_id: string;
  ward_code: string;
  ward_name: string;
  lga_code: string;
  lga_name: string;
  state_code: string;
  state_name: string;
}

interface PollingUnitLocatorProps {
  title: string;
  subtitle: string;
  externalQuery?: string;
}

const STORAGE_KEY = "naijavote_saved_pu_v2";

const QUICK_STATES: GeoOption[] = [
  { code: "24", name: "LAGOS" },
  { code: "37", name: "FCT" },
  { code: "19", name: "KANO" },
  { code: "32", name: "RIVERS" },
  { code: "30", name: "OYO" },
  { code: "14", name: "ENUGU" },
  { code: "18", name: "KADUNA" },
  { code: "04", name: "ANAMBRA" },
];

const INITIAL_STATES: GeoOption[] = [
  { code: "01", name: "ABIA" },
  { code: "02", name: "ADAMAWA" },
  { code: "03", name: "AKWA IBOM" },
  { code: "04", name: "ANAMBRA" },
  { code: "05", name: "BAUCHI" },
  { code: "06", name: "BAYELSA" },
  { code: "07", name: "BENUE" },
  { code: "08", name: "BORNO" },
  { code: "09", name: "CROSS RIVER" },
  { code: "10", name: "DELTA" },
  { code: "11", name: "EBONYI" },
  { code: "12", name: "EDO" },
  { code: "13", name: "EKITI" },
  { code: "14", name: "ENUGU" },
  { code: "37", name: "FCT" },
  { code: "15", name: "GOMBE" },
  { code: "16", name: "IMO" },
  { code: "17", name: "JIGAWA" },
  { code: "18", name: "KADUNA" },
  { code: "19", name: "KANO" },
  { code: "20", name: "KATSINA" },
  { code: "21", name: "KEBBI" },
  { code: "22", name: "KOGI" },
  { code: "23", name: "KWARA" },
  { code: "24", name: "LAGOS" },
  { code: "25", name: "NASARAWA" },
  { code: "26", name: "NIGER" },
  { code: "27", name: "OGUN" },
  { code: "28", name: "ONDO" },
  { code: "29", name: "OSUN" },
  { code: "30", name: "OYO" },
  { code: "31", name: "PLATEAU" },
  { code: "32", name: "RIVERS" },
  { code: "33", name: "SOKOTO" },
  { code: "34", name: "TARABA" },
  { code: "35", name: "YOBE" },
  { code: "36", name: "ZAMFARA" },
];

export function PollingUnitLocator({
  title,
  subtitle,
  externalQuery,
}: PollingUnitLocatorProps) {
  const [statesList, setStatesList] = useState<GeoOption[]>(INITIAL_STATES);
  const [lgasList, setLgasList] = useState<GeoOption[]>([]);
  const [wardsList, setWardsList] = useState<GeoOption[]>([]);

  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedLga, setSelectedLga] = useState<string>("");
  const [selectedWard, setSelectedWard] = useState<string>("");
  const [query, setQuery] = useState<string>("");

  const [items, setItems] = useState<InecPollingUnit[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [requiresFilter, setRequiresFilter] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [metaLoading, setMetaLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [fuzzyInfo, setFuzzyInfo] = useState<{
    resolvedName?: string;
    method?: string;
    candidates?: Array<{ name: string; code: string; score: number }>;
  } | null>(null);

  const [savedUnit, setSavedUnit] = useState<InecPollingUnit | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    if (externalQuery && externalQuery.trim()) {
      setQuery(externalQuery.trim());
      setPage(1);
    }
  }, [externalQuery]);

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

  useEffect(() => {
    if (!selectedState) {
      setLgasList([]);
      setWardsList([]);
      return;
    }

    let cancelled = false;
    setMetaLoading(true);
    setErrorMsg("");

    const params = new URLSearchParams({ mode: "meta", state: selectedState });
    if (selectedLga) params.set("lga", selectedLga);

    fetch(`/api/polling-units?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data.states) && data.states.length > 0) {
          setStatesList(data.states);
        }
        setLgasList(Array.isArray(data.lgas) ? data.lgas : []);
        setWardsList(Array.isArray(data.wards) ? data.wards : []);
        setMetaLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setMetaLoading(false);
        setErrorMsg("Could not load LGAs or wards. Refresh the page and try again.");
      });

    return () => {
      cancelled = true;
    };
  }, [selectedState, selectedLga]);

  useEffect(() => {
    let cancelled = false;
    const timeoutId = setTimeout(() => {
      const params = new URLSearchParams({ page: String(page), limit: "24" });
      if (selectedState) params.set("state", selectedState);
      if (selectedLga) params.set("lga", selectedLga);
      if (selectedWard) params.set("ward", selectedWard);
      if (query.trim()) params.set("q", query.trim());

      setLoading(true);
      setErrorMsg("");
      fetch(`/api/polling-units?${params.toString()}`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          if (cancelled) return;
          setItems(Array.isArray(data.items) ? data.items : []);
          setTotal(typeof data.total === "number" ? data.total : 0);
          setTotalPages(
            typeof data.totalPages === "number" ? data.totalPages : 1,
          );
          setRequiresFilter(Boolean(data.requiresFilter));
          setFuzzyInfo(data.fuzzy || null);
          setLoading(false);
        })
        .catch(() => {
          if (cancelled) return;
          setLoading(false);
          setErrorMsg("Could not load polling units. Refresh the page and try again.");
        });
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [selectedState, selectedLga, selectedWard, query, page]);

  const handleStateChange = (value: string) => {
    setSelectedState(value);
    setSelectedLga("");
    setSelectedWard("");
    setLgasList([]);
    setWardsList([]);
    setPage(1);
  };

  const handleLgaChange = (value: string) => {
    setSelectedLga(value);
    setSelectedWard("");
    setWardsList([]);
    setPage(1);
  };

  const handleWardChange = (value: string) => {
    setSelectedWard(value);
    setPage(1);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSelectedState("");
    setSelectedLga("");
    setSelectedWard("");
    setLgasList([]);
    setWardsList([]);
    setQuery("");
    setPage(1);
  };

  const toggleSaveUnit = (unit: InecPollingUnit) => {
    const isAlreadySaved = savedUnit?.full_code === unit.full_code;
    const next = isAlreadySaved ? null : unit;
    setSavedUnit(next);
    try {
      if (next) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
      window.dispatchEvent(new Event("storage"));
    } catch {
      // Ignore storage write errors
    }
  };

  const copyUnitCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <section id="locator" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            01 / INEC Polling Unit Directory
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {subtitle} Covers 37 states, 774 LGAs, 8,809 wards, and 176,846 polling units.
          </p>
        </div>
        <a
          href="https://cvr.inecnigeria.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 border border-[#0d1b14] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0d1b14] transition-colors hover:bg-[#0d1b14] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f]"
        >
          Official INEC CVR
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <aside className="space-y-5 lg:sticky lg:top-20 lg:col-span-4">
          <div className="border border-[#0d1b14] bg-white p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0d1b14]">
                Filter Directory
              </span>
              {(selectedState || selectedLga || selectedWard || query) && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="cursor-pointer font-mono text-[11px] font-bold uppercase tracking-wider text-[#006b3f] hover:underline"
                >
                  Reset All
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="pu-search"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  Name or INEC Code
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="pu-search"
                    type="text"
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder="Alausa or 24/11/01/001"
                    className="min-h-[44px] w-full border border-[#0d1b14]/30 bg-[#f4f3ee]/50 pl-9 pr-9 py-2 text-sm font-medium text-[#0d1b14] placeholder:text-slate-400 focus:border-[#006b3f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#006b3f]/25"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => handleQueryChange("")}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-3 flex h-6 w-6 cursor-pointer items-center justify-center text-slate-500 hover:text-[#0d1b14]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="pu-state"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  1. State (37)
                </label>
                <select
                  id="pu-state"
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="min-h-[44px] w-full cursor-pointer border border-[#0d1b14]/30 bg-white px-3 py-2 text-sm font-medium text-[#0d1b14] focus:border-[#006b3f] focus:outline-none focus:ring-2 focus:ring-[#006b3f]/25"
                >
                  <option value="">All States</option>
                  {statesList.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pu-lga"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  2. Local Gov. Area
                </label>
                <select
                  id="pu-lga"
                  value={selectedLga}
                  disabled={!selectedState || metaLoading}
                  onChange={(e) => handleLgaChange(e.target.value)}
                  className="min-h-[44px] w-full cursor-pointer border border-[#0d1b14]/30 bg-white px-3 py-2 text-sm font-medium text-[#0d1b14] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 focus:border-[#006b3f] focus:outline-none focus:ring-2 focus:ring-[#006b3f]/25"
                >
                  <option value="">
                    {!selectedState
                      ? "Select state first"
                      : metaLoading && lgasList.length === 0
                        ? "Loading LGAs..."
                        : `All LGAs (${lgasList.length})`}
                  </option>
                  {lgasList.map((lga) => (
                    <option key={lga.code} value={lga.code}>
                      {lga.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pu-ward"
                  className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  3. Ward (RA)
                </label>
                <select
                  id="pu-ward"
                  value={selectedWard}
                  disabled={!selectedLga || metaLoading}
                  onChange={(e) => handleWardChange(e.target.value)}
                  className="min-h-[44px] w-full cursor-pointer border border-[#0d1b14]/30 bg-white px-3 py-2 text-sm font-medium text-[#0d1b14] disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 focus:border-[#006b3f] focus:outline-none focus:ring-2 focus:ring-[#006b3f]/25"
                >
                  <option value="">
                    {!selectedLga
                      ? "Select LGA first"
                      : metaLoading && wardsList.length === 0
                        ? "Loading wards..."
                        : `All Wards (${wardsList.length})`}
                  </option>
                  {wardsList.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {savedUnit ? (
            <div className="border-2 border-[#006b3f] bg-[#033d27] text-white">
              <div className="flex items-center justify-between border-b border-dashed border-white/25 px-5 py-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  My Polling Unit Pass
                </span>
                <span className="font-mono text-xs font-bold text-white">
                  {savedUnit.full_code}
                </span>
              </div>
              <div className="p-5">
                <p className="font-display text-lg font-extrabold leading-snug text-white">
                  {savedUnit.name}
                </p>
                <p className="mt-2 text-xs text-emerald-100/90">
                  Ward: {savedUnit.ward_name}
                </p>
                <p className="text-xs text-emerald-100/80">
                  {savedUnit.lga_name}, {savedUnit.state_name}
                </p>
                {savedUnit.location && (
                  <p className="mt-1.5 text-xs text-emerald-200/70">
                    {savedUnit.location}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/15 pt-4">
                  <button
                    type="button"
                    onClick={() => copyUnitCode(savedUnit.full_code)}
                    className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 bg-white px-3 py-1.5 text-xs font-bold text-[#033d27] transition-colors hover:bg-emerald-50"
                  >
                    {copiedCode === savedUnit.full_code ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadVoterPassPng(savedUnit)}
                    className="inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 border border-emerald-300/60 bg-emerald-900/40 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800/70"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PNG Pass
                  </button>
                  <a
                    href={buildWhatsAppShareUrl(savedUnit)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                    aria-label="Share polling unit on WhatsApp"
                  >
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleSaveUnit(savedUnit)}
                    aria-label="Remove saved polling unit"
                    className="inline-flex min-h-[38px] cursor-pointer items-center justify-center border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-red-400 hover:bg-red-950/60"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-dashed border-[#0d1b14]/30 bg-[#eae8e0]/60 p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
                My Polling Unit Pass
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Save any polling unit from the results to pin your INEC code and ward details here for election day.
              </p>
            </div>
          )}
        </aside>

        <div className="lg:col-span-8">
          {errorMsg && (
            <div
              role="alert"
              className="mb-4 border border-red-400 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800"
            >
              {errorMsg}
            </div>
          )}

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border border-[#0d1b14]/15 bg-white px-4 py-3 text-xs">
            <span className="flex items-center gap-2 font-mono font-semibold text-[#0d1b14]">
              {(loading || metaLoading) && (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin text-[#006b3f]"
                  aria-hidden="true"
                />
              )}
              {requiresFilter
                ? "READY — SELECT A STATE OR ENTER 2+ CHARACTERS"
                : `${total.toLocaleString()} POLLING ${
                    total === 1 ? "UNIT" : "UNITS"
                  } FOUND`}
            </span>
            {!requiresFilter && totalPages > 1 && (
              <span className="font-mono text-[11px] text-slate-500">
                PAGE {page} / {totalPages.toLocaleString()}
              </span>
            )}
          </div>

          {requiresFilter && !loading && (
            <div className="border border-[#0d1b14]/20 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#006b3f]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-extrabold text-[#0d1b14]">
                  Quick-Start by State
                </h3>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Select a state below or use the filter rail to narrow down by LGA, Ward, or INEC code.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {QUICK_STATES.map((st) => (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => handleStateChange(st.code)}
                    className="min-h-[44px] cursor-pointer border border-[#0d1b14]/20 bg-[#f4f3ee] px-3 py-2 font-mono text-xs font-bold text-[#0d1b14] transition-colors hover:border-[#006b3f] hover:bg-[#006b3f] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f]"
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {fuzzyInfo?.resolvedName && (
            <div className="mb-4 border-l-4 border-[#006b3f] bg-white px-4 py-3 text-xs text-slate-700">
              Showing closest INEC match for{" "}
              <span className="font-bold text-[#006b3f]">
                {fuzzyInfo.resolvedName}
              </span>
              .
            </div>
          )}

          {!requiresFilter && items.length === 0 && !loading ? (
            <div className="border border-dashed border-[#0d1b14]/30 bg-white p-8 text-center">
              <p className="font-display text-base font-bold text-[#0d1b14]">
                No polling units matched your search.
              </p>
              {fuzzyInfo?.candidates && fuzzyInfo.candidates.length > 0 ? (
                <div className="mt-4">
                  <p className="mb-2 text-xs text-slate-500">Did you mean:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {fuzzyInfo.candidates.map((cand) => (
                      <button
                        key={cand.code}
                        type="button"
                        onClick={() => handleQueryChange(cand.name)}
                        className="min-h-[36px] cursor-pointer border border-[#006b3f] bg-white px-3 py-1.5 text-xs font-bold text-[#006b3f] hover:bg-[#006b3f] hover:text-white"
                      >
                        {cand.name}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-xs text-slate-500">
                  Try a shorter keyword, clear the ward filter, or enter a full INEC code such as 24/11/01/001.
                </p>
              )}
            </div>
          ) : (
            !requiresFilter && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((pu) => {
                    const isSaved = savedUnit?.full_code === pu.full_code;
                    const isCopied = copiedCode === pu.full_code;
                    return (
                      <article
                        key={pu.full_code}
                        className={`flex flex-col justify-between border p-4 transition-colors ${
                          isSaved
                            ? "border-2 border-[#006b3f] bg-emerald-50/40"
                            : "border-[#0d1b14]/20 bg-white hover:border-[#0d1b14]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                            <span className="font-mono text-xs font-bold text-[#006b3f]">
                              {pu.full_code}
                            </span>
                            <button
                              type="button"
                              onClick={() => copyUnitCode(pu.full_code)}
                              aria-label={`Copy INEC code ${pu.full_code}`}
                              className="inline-flex cursor-pointer items-center gap-1 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-500 hover:bg-slate-100 hover:text-[#0d1b14]"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-[#006b3f]" aria-hidden="true" />
                                  <span className="text-[#006b3f]">COPIED</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>COPY</span>
                                </>
                              )}
                            </button>
                          </div>

                          <h3 className="font-display mt-3 text-base font-bold leading-snug text-[#0d1b14]">
                            {pu.name}
                          </h3>
                          <p className="mt-1.5 text-xs font-semibold text-slate-700">
                            Ward: {pu.ward_name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {pu.lga_name}, {pu.state_name}
                          </p>
                          {pu.location && (
                            <p className="mt-1.5 text-xs text-slate-500">
                              {pu.location}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 pt-3">
                          <button
                            type="button"
                            aria-pressed={isSaved}
                            onClick={() => toggleSaveUnit(pu)}
                            className={`inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 border px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006b3f] ${
                              isSaved
                                ? "border-[#006b3f] bg-[#006b3f] text-white"
                                : "border-[#0d1b14]/25 bg-[#f4f3ee] text-[#0d1b14] hover:border-[#006b3f] hover:bg-[#006b3f] hover:text-white"
                            }`}
                          >
                            {isSaved ? (
                              <>
                                <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                Saved Pass
                              </>
                            ) : (
                              <>
                                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                                Save Pass
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <div className="mt-5 flex items-center justify-between border border-[#0d1b14]/20 bg-white px-4 py-3">
                    <button
                      type="button"
                      disabled={page <= 1 || loading}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 border border-[#0d1b14]/25 bg-[#f4f3ee] px-3 py-1.5 text-xs font-bold text-[#0d1b14] transition-colors hover:bg-[#0d1b14] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Prev
                    </button>
                    <span className="font-mono text-xs font-bold tabular-nums text-slate-700">
                      Page {page} of {totalPages.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      disabled={page >= totalPages || loading}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 border border-[#0d1b14]/25 bg-[#f4f3ee] px-3 py-1.5 text-xs font-bold text-[#0d1b14] transition-colors hover:bg-[#0d1b14] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            )
          )}
          {(() => {
            const activeStateObj = statesList.find(
              (s) => s.code === selectedState,
            );
            const activeLgaObj = lgasList.find((l) => l.code === selectedLga);
            const ballotState = activeStateObj?.name || savedUnit?.state_name;
            const ballotLga = activeLgaObj?.name || (activeStateObj ? undefined : savedUnit?.lga_name);
            return ballotState ? (
              <BallotPreview stateName={ballotState} lgaName={ballotLga} />
            ) : null;
          })()}
        </div>
      </div>
    </section>
  );
}
