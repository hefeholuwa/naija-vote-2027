"use client";

import { useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  MapPin,
  Search,
} from "lucide-react";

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
}

const STORAGE_KEY = "naijavote_saved_pu_v2";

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

  // Load LGAs and wards when state or LGA changes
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

  // Search polling units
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
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <section
      id="locator"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#006b3f]" aria-hidden="true" />
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {subtitle} Covers all 37 states, 774 LGAs, 8,809 wards, and 176,846
            INEC polling units.
          </p>
        </div>
        <a
          href="https://cvr.inecnigeria.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-800/20 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#006b3f] hover:bg-emerald-100 transition-colors shrink-0"
        >
          Official INEC Portal
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {savedUnit && (
        <div className="mb-5 rounded-xl border border-[#006b3f]/30 bg-emerald-50/70 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006b3f]">
                Saved Polling Unit
              </p>
              <p className="mt-0.5 text-base font-bold text-slate-900">
                {savedUnit.name}
              </p>
              <p className="text-xs text-slate-700 mt-1">
                Code:{" "}
                <span className="font-mono font-semibold">
                  {savedUnit.full_code}
                </span>{" "}
                | Ward: {savedUnit.ward_name} | {savedUnit.lga_name},{" "}
                {savedUnit.state_name}
              </p>
              {savedUnit.location && (
                <p className="text-xs text-slate-600 mt-0.5">
                  Location: {savedUnit.location}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => toggleSaveUnit(savedUnit)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-5">
        <div>
          <label
            htmlFor="pu-state"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            State
          </label>
          <select
            id="pu-state"
            value={selectedState}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#006b3f] focus:outline-none"
          >
            <option value="">Select a State (37)</option>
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
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Local Government Area
          </label>
          <select
            id="pu-lga"
            value={selectedLga}
            disabled={!selectedState || metaLoading}
            onChange={(e) => handleLgaChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-[#006b3f] focus:outline-none"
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
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Ward (Registration Area)
          </label>
          <select
            id="pu-ward"
            value={selectedWard}
            disabled={!selectedLga || metaLoading}
            onChange={(e) => handleWardChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-[#006b3f] focus:outline-none"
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

        <div>
          <label
            htmlFor="pu-search"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Search Name or INEC Code
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="pu-search"
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="e.g. Alausa or 24/11/01/001"
              className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#006b3f] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-2">
          {(loading || metaLoading) && (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#006b3f]" />
          )}
          {requiresFilter
            ? "Select a State or enter at least 2 characters to search 176,846 polling units."
            : `Found ${total.toLocaleString()} matching polling ${
                total === 1 ? "unit" : "units"
              }`}
        </span>
        {(selectedState || selectedLga || selectedWard || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedState("");
              setSelectedLga("");
              setSelectedWard("");
              setLgasList([]);
              setWardsList([]);
              setQuery("");
              setPage(1);
            }}
            className="font-semibold text-[#006b3f] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {fuzzyInfo?.resolvedName && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs text-slate-700">
          Showing closest INEC match for{" "}
          <span className="font-semibold text-[#006b3f]">
            {fuzzyInfo.resolvedName}
          </span>
          .
        </div>
      )}

      {!requiresFilter && items.length === 0 && !loading ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
          <p className="text-sm font-medium text-slate-700">
            No polling units matched your search.
          </p>
          {fuzzyInfo?.candidates && fuzzyInfo.candidates.length > 0 ? (
            <div className="mt-3">
              <p className="text-xs text-slate-500 mb-2">Did you mean:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {fuzzyInfo.candidates.map((cand) => (
                  <button
                    key={cand.code}
                    type="button"
                    onClick={() => handleQueryChange(cand.name)}
                    className="rounded-lg border border-emerald-800/20 bg-white px-3 py-1 text-xs font-semibold text-[#006b3f] hover:bg-emerald-50"
                  >
                    {cand.name}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-1 text-xs text-slate-500">
              Try a shorter keyword, clear the ward filter, or enter a full INEC
              code such as 24/11/01/001.
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((pu) => {
              const isSaved = savedUnit?.full_code === pu.full_code;
              return (
                <article
                  key={pu.full_code}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 hover:border-emerald-800/30 transition-colors"
                >
                  <div>
                    <span className="inline-block rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-xs font-semibold text-slate-800">
                      {pu.full_code}
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-slate-900">
                      {pu.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-700">
                      Ward: {pu.ward_name}
                    </p>
                    <p className="text-xs text-slate-600">
                      {pu.lga_name}, {pu.state_name}
                    </p>
                    {pu.location && (
                      <p className="mt-1 text-xs text-slate-500">
                        {pu.location}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => toggleSaveUnit(pu)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSaved
                          ? "bg-[#006b3f] text-white"
                          : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Saved My Unit
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                          Save Unit
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <span className="text-xs font-medium text-slate-600">
                Page {page} of {totalPages.toLocaleString()}
              </span>
              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
