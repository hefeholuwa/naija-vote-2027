"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";

interface GeoState {
  geo_id: string;
  name: string;
}

interface OfficeSummary {
  parties?: Record<string, number>;
  total?: number;
  winner?: string;
}

interface NationalStateRow {
  geo_id: string;
  state: string;
  party_totals?: {
    presidential?: OfficeSummary;
    governor?: OfficeSummary;
  };
}

interface LgaRow {
  lga_id: number;
  lga: string;
  parties: Record<string, number>;
  total: number;
}

interface StateDetailResponse {
  year: string;
  geo_id: string;
  state: string;
  presidential?: {
    party_totals?: Record<string, number>;
    winner?: string;
    total_votes?: number;
    lga_count?: number;
    lgas?: LgaRow[];
  };
  governor?: {
    party_totals?: Record<string, number>;
    winner?: string;
    total_votes?: number;
    lga_count?: number;
    lgas?: LgaRow[];
  };
}

interface OutlierRow {
  pu_code: string;
  pu_name: string;
  state: string;
  lga: string;
  ward: string;
  election_type: string;
  registered_voters: number | null;
  total_votes: number;
  winner: string;
  ratio: number | null;
  rules: string[];
}

export function HistoricalResultsAndOutliers() {
  const [activeTab, setActiveTab] = useState<"results" | "outliers">("results");
  const [year, setYear] = useState<"2023" | "2019">("2023");
  const [statesList, setStatesList] = useState<GeoState[]>([]);
  const [selectedGeo, setSelectedGeo] = useState<string>("");

  // Results state
  const [nationalStates, setNationalStates] = useState<NationalStateRow[]>([]);
  const [stateDetail, setStateDetail] = useState<StateDetailResponse | null>(
    null,
  );
  const [resultsLoading, setResultsLoading] = useState<boolean>(false);

  // Outliers state
  const [ruleFilter, setRuleFilter] = useState<string>("over_voting");
  const [outliers, setOutliers] = useState<OutlierRow[]>([]);
  const [outliersTotal, setOutliersTotal] = useState<number>(0);
  const [outliersOffset, setOutliersOffset] = useState<number>(0);
  const [hasMoreOutliers, setHasMoreOutliers] = useState<boolean>(false);
  const [outliersLoading, setOutliersLoading] = useState<boolean>(false);

  // Load canonical states list
  useEffect(() => {
    let cancelled = false;
    fetch("https://api.nigeria2.com/api/v1/states")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { states?: GeoState[] } | null) => {
        if (!cancelled && data?.states) {
          setStatesList(data.states);
        }
      })
      .catch(() => {
        // Ignore network errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Load national or state results
  useEffect(() => {
    if (activeTab !== "results") return;
    let cancelled = false;
    setResultsLoading(true);

    if (!selectedGeo) {
      setStateDetail(null);
      fetch(`https://api.nigeria2.com/api/v1/results/${year}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { states?: NationalStateRow[] } | null) => {
          if (cancelled) return;
          setNationalStates(Array.isArray(data?.states) ? data.states : []);
          setResultsLoading(false);
        })
        .catch(() => {
          if (!cancelled) setResultsLoading(false);
        });
    } else {
      fetch(`https://api.nigeria2.com/api/v1/results/${year}/${selectedGeo}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: StateDetailResponse | null) => {
          if (cancelled) return;
          setStateDetail(data);
          setResultsLoading(false);
        })
        .catch(() => {
          if (!cancelled) setResultsLoading(false);
        });
    }

    return () => {
      cancelled = true;
    };
  }, [activeTab, year, selectedGeo]);

  // Load outliers
  useEffect(() => {
    if (activeTab !== "outliers") return;
    let cancelled = false;
    setOutliersLoading(true);

    const params = new URLSearchParams({
      limit: "12",
      offset: String(outliersOffset),
    });
    if (selectedGeo) params.set("state", selectedGeo);
    if (ruleFilter) params.set("rule", ruleFilter);

    fetch(`https://api.nigeria2.com/api/v1/outliers/${year}?${params.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            outliers?: OutlierRow[];
            total?: number;
            has_more?: boolean;
          } | null,
        ) => {
          if (cancelled) return;
          setOutliers(Array.isArray(data?.outliers) ? data.outliers : []);
          setOutliersTotal(typeof data?.total === "number" ? data.total : 0);
          setHasMoreOutliers(Boolean(data?.has_more));
          setOutliersLoading(false);
        },
      )
      .catch(() => {
        if (!cancelled) setOutliersLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeTab, year, selectedGeo, ruleFilter, outliersOffset]);

  const topParties = (parties?: Record<string, number>) => {
    if (!parties) return [];
    return Object.entries(parties)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  };

  return (
    <section id="historical-explorer" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            Historical Archive & Watchlist
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
            2019 & 2023 Election Results and Anomalies
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore state and LGA party totals or inspect flagged over-voting outliers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex border border-[#0d1b14]">
            {(["2023", "2019"] as const).map((yr) => (
              <button
                key={yr}
                type="button"
                aria-pressed={year === yr}
                onClick={() => {
                  setYear(yr);
                  setOutliersOffset(0);
                }}
                className={`min-h-[38px] cursor-pointer px-3.5 py-1.5 font-mono text-xs font-bold ${
                  year === yr
                    ? "bg-[#0d1b14] text-white"
                    : "bg-white text-[#0d1b14] hover:bg-[#eae8e0]"
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          <div className="flex border border-[#0d1b14]">
            <button
              type="button"
              aria-pressed={activeTab === "results"}
              onClick={() => setActiveTab("results")}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 px-3.5 py-1.5 font-mono text-xs font-bold uppercase ${
                activeTab === "results"
                  ? "bg-[#006b3f] text-white"
                  : "bg-white text-[#0d1b14] hover:bg-[#eae8e0]"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              State & LGA Results
            </button>
            <button
              type="button"
              aria-pressed={activeTab === "outliers"}
              onClick={() => setActiveTab("outliers")}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 px-3.5 py-1.5 font-mono text-xs font-bold uppercase ${
                activeTab === "outliers"
                  ? "bg-[#b45309] text-white"
                  : "bg-white text-[#0d1b14] hover:bg-[#eae8e0]"
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Outliers Watchlist
            </button>
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3 border border-[#0d1b14]/20 bg-white p-4">
        <div className="w-full sm:w-64">
          <label
            htmlFor="hist-state-select"
            className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600"
          >
            Filter by State (37)
          </label>
          <select
            id="hist-state-select"
            value={selectedGeo}
            onChange={(e) => {
              setSelectedGeo(e.target.value);
              setOutliersOffset(0);
            }}
            className="min-h-[40px] w-full cursor-pointer border border-[#0d1b14]/30 bg-[#f4f3ee]/50 px-3 py-1.5 text-xs font-bold text-[#0d1b14]"
          >
            <option value="">All States (National)</option>
            {statesList.map((st) => (
              <option key={st.geo_id} value={st.geo_id}>
                {st.name}
              </option>
            ))}
          </select>
        </div>

        {activeTab === "outliers" && (
          <div className="w-full sm:w-64">
            <label
              htmlFor="outlier-rule-select"
              className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600"
            >
              Anomaly Rule
            </label>
            <select
              id="outlier-rule-select"
              value={ruleFilter}
              onChange={(e) => {
                setRuleFilter(e.target.value);
                setOutliersOffset(0);
              }}
              className="min-h-[40px] w-full cursor-pointer border border-[#0d1b14]/30 bg-[#f4f3ee]/50 px-3 py-1.5 text-xs font-bold text-[#0d1b14]"
            >
              <option value="over_voting">Over-Voting (&gt;= 2x Registered)</option>
              <option value="large_roll">Large Roll (&gt; 10,000 Registered)</option>
              <option value="no_roll">No Register (&gt; 2,000 Votes)</option>
              <option value="">All Anomaly Rules</option>
            </select>
          </div>
        )}
      </div>

      {activeTab === "results" && (
        <div>
          {resultsLoading ? (
            <div className="flex items-center gap-2 border border-[#0d1b14]/20 bg-white p-6 font-mono text-xs text-slate-600">
              <Loader2 className="h-4 w-4 animate-spin text-[#006b3f]" aria-hidden="true" />
              Loading {year} election results...
            </div>
          ) : !selectedGeo ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nationalStates.map((row) => {
                const pres = row.party_totals?.presidential;
                const leaders = topParties(pres?.parties).slice(0, 3);
                return (
                  <button
                    key={row.geo_id}
                    type="button"
                    onClick={() => setSelectedGeo(row.geo_id)}
                    className="cursor-pointer border border-[#0d1b14]/20 bg-white p-4 text-left transition-colors hover:border-[#0d1b14] hover:bg-[#eae8e0]/40"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="font-display text-base font-extrabold text-[#0d1b14]">
                        {row.state}
                      </span>
                      {pres?.winner && (
                        <span className="bg-[#033d27] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          WINNER: {pres.winner}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 space-y-1 font-mono text-xs">
                      {leaders.map(([party, votes]) => (
                        <div
                          key={party}
                          className="flex items-center justify-between text-slate-700"
                        >
                          <span className="font-bold">{party}</span>
                          <span>{votes.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            stateDetail && (
              <div className="space-y-6">
                <div className="border border-[#0d1b14] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0d1b14]/15 pb-3">
                    <h3 className="font-display text-xl font-extrabold text-[#0d1b14]">
                      {stateDetail.state} · {year} Presidential Breakdown
                    </h3>
                    <span className="font-mono text-xs font-bold text-[#006b3f]">
                      TOTAL VOTES:{" "}
                      {stateDetail.presidential?.total_votes?.toLocaleString() ??
                        "--"}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {topParties(stateDetail.presidential?.party_totals).map(
                      ([party, votes]) => (
                        <div
                          key={party}
                          className="border border-[#0d1b14]/15 bg-[#f4f3ee] p-3"
                        >
                          <span className="font-mono text-xs font-bold text-[#006b3f]">
                            {party}
                          </span>
                          <p className="font-mono mt-1 text-lg font-extrabold text-[#0d1b14]">
                            {votes.toLocaleString()}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {stateDetail.presidential?.lgas && (
                  <div className="border border-[#0d1b14] bg-white p-5">
                    <h4 className="font-display mb-4 text-lg font-extrabold text-[#0d1b14]">
                      LGA Results ({stateDetail.presidential.lgas.length} LGAs)
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {stateDetail.presidential.lgas.map((lga) => {
                        const top = topParties(lga.parties).slice(0, 3);
                        return (
                          <div
                            key={lga.lga_id}
                            className="border border-[#0d1b14]/15 bg-[#f4f3ee]/50 p-3.5"
                          >
                            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                              <span className="font-display text-sm font-bold text-[#0d1b14]">
                                {lga.lga}
                              </span>
                              <span className="font-mono text-[10px] font-semibold text-slate-600">
                                {lga.total.toLocaleString()}
                              </span>
                            </div>
                            <div className="mt-2 space-y-1 font-mono text-[11px]">
                              {top.map(([p, v]) => (
                                <div
                                  key={p}
                                  className="flex justify-between text-slate-700"
                                >
                                  <span className="font-bold">{p}</span>
                                  <span>{v.toLocaleString()}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}

      {activeTab === "outliers" && (
        <div>
          {outliersLoading ? (
            <div className="flex items-center gap-2 border border-[#0d1b14]/20 bg-white p-6 font-mono text-xs text-slate-600">
              <Loader2 className="h-4 w-4 animate-spin text-[#b45309]" aria-hidden="true" />
              Loading {year} anomaly outliers...
            </div>
          ) : (
            <>
              <div className="mb-3 font-mono text-xs font-bold text-[#0d1b14]">
                {outliersTotal.toLocaleString()} FLAGGED UNITS FOUND
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {outliers.map((item, idx) => (
                  <article
                    key={`${item.pu_code}-${item.election_type}-${idx}`}
                    className="border border-[#b45309]/40 bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                      <span className="font-mono text-xs font-bold text-[#b45309]">
                        {item.pu_code}
                      </span>
                      <span className="bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#b45309]">
                        {item.rules.join(", ")}
                      </span>
                    </div>
                    <h3 className="font-display mt-2.5 text-sm font-bold text-[#0d1b14] capitalize">
                      {item.pu_name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {item.ward} · {item.lga}, {item.state}
                    </p>
                    <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5 font-mono text-xs">
                      <div>
                        <dt className="text-[10px] text-slate-500">REGISTERED</dt>
                        <dd className="font-bold text-[#0d1b14]">
                          {item.registered_voters !== null
                            ? item.registered_voters.toLocaleString()
                            : "N/A"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] text-slate-500">TOTAL VOTES</dt>
                        <dd className="font-bold text-[#b45309]">
                          {item.total_votes.toLocaleString()}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border border-[#0d1b14]/20 bg-white px-4 py-3">
                <button
                  type="button"
                  disabled={outliersOffset <= 0 || outliersLoading}
                  onClick={() =>
                    setOutliersOffset((o) => Math.max(0, o - 12))
                  }
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border border-[#0d1b14]/25 bg-[#f4f3ee] px-3 py-1 text-xs font-bold text-[#0d1b14] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <span className="font-mono text-xs font-semibold text-slate-600">
                  Showing {outliersOffset + 1}–{outliersOffset + outliers.length} of{" "}
                  {outliersTotal.toLocaleString()}
                </span>
                <button
                  type="button"
                  disabled={!hasMoreOutliers || outliersLoading}
                  onClick={() => setOutliersOffset((o) => o + 12)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border border-[#0d1b14]/25 bg-[#f4f3ee] px-3 py-1 text-xs font-bold text-[#0d1b14] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
