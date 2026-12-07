"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CalendarClock,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  Focus,
  Loader2,
  Newspaper,
  Play,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Tv,
} from "lucide-react";
import type { NewsItem } from "@/app/api/news/route";
import type { BroadcastChannel } from "@/app/api/broadcasts/route";
import type { UnitPulseReport } from "@/app/api/unit-pulse/route";
import type { InecPollingUnit } from "@/components/PollingUnitLocator";
import { HlsVideoPlayer } from "@/components/HlsVideoPlayer";
import { NigeriaSituationMap } from "@/components/NigeriaSituationMap";
import {
  ELECTION_MILESTONES_2027,
  GEOPOLITICAL_ZONES,
} from "@/data/geopoliticalZones";

const FALLBACK_CHANNELS: BroadcastChannel[] = [
  {
    id: "newscentral",
    name: "News Central",
    streamType: "hls",
    hlsUrl: "https://wf.newscentral.ng:8443/hls/stream.m3u8",
    watchUrl: "https://newscentral.ng/",
    liveVideoId: null,
    isLive: true,
  },
  {
    id: "silverbird",
    name: "Silverbird 24",
    streamType: "hls",
    hlsUrl:
      "https://tc1-atunwadigital.streamguys1.com/silverbird/silverbirdtv/playlist.m3u8",
    watchUrl: "https://silverbirdtv.com/",
    liveVideoId: null,
    isLive: true,
  },
  {
    id: "africanews",
    name: "Africanews",
    streamType: "hls",
    hlsUrl:
      "https://cdn-euronews.akamaized.net/live/eds/africanews-en/25049/index.m3u8",
    watchUrl: "https://www.africanews.com/",
    liveVideoId: null,
    isLive: true,
  },
  {
    id: "africa24",
    name: "Africa 24",
    streamType: "hls",
    hlsUrl:
      "https://edge20.vedge.infomaniak.com/livecast/ik:africa24english/manifest.m3u8",
    watchUrl: "https://africa24tv.com/",
    liveVideoId: null,
    isLive: true,
  },
  {
    id: "france24",
    name: "France 24",
    streamType: "hls",
    hlsUrl:
      "https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_2300.m3u8",
    watchUrl: "https://www.france24.com/en/live",
    liveVideoId: null,
    isLive: true,
  },
  {
    id: "dw",
    name: "DW News",
    streamType: "hls",
    hlsUrl:
      "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8",
    watchUrl: "https://www.dw.com/en/live-tv/s-100825",
    liveVideoId: null,
    isLive: true,
  },
  {
    id: "channels",
    name: "Channels TV",
    streamType: "youtube",
    channelId: "UCEXGDNclvmg6RW0vipJYsTQ",
    watchUrl: "https://www.youtube.com/channel/UCEXGDNclvmg6RW0vipJYsTQ/live",
    liveVideoId: "tjX9NWQLs8Y",
    isLive: true,
  },
  {
    id: "arise",
    name: "Arise News",
    streamType: "youtube",
    channelId: "UCyEJX-kSj0kOOCS7Qlq2G7g",
    watchUrl: "https://www.youtube.com/channel/UCyEJX-kSj0kOOCS7Qlq2G7g/live",
    liveVideoId: "1tYNoWenZBo",
    isLive: true,
  },
  {
    id: "tvc",
    name: "TVC News",
    streamType: "youtube",
    channelId: "UCgp4A6I8LCWrhUzn-5SbKvA",
    watchUrl: "https://www.youtube.com/channel/UCgp4A6I8LCWrhUzn-5SbKvA/live",
    liveVideoId: "5qZKM7m1Moc",
    isLive: true,
  },
  {
    id: "ait",
    name: "AIT Live",
    streamType: "youtube",
    channelId: "UCBJvTeuSKEpZZV3E5EKEd4g",
    watchUrl: "https://www.youtube.com/channel/UCBJvTeuSKEpZZV3E5EKEd4g/live",
    liveVideoId: "WJ7gfilpqtI",
    isLive: true,
  },
  {
    id: "aljazeera",
    name: "Al Jazeera",
    streamType: "youtube",
    channelId: "UCNye-wNBqNL5ZzHSJj3l8Bg",
    watchUrl: "https://www.youtube.com/channel/UCNye-wNBqNL5ZzHSJj3l8Bg/live",
    liveVideoId: "gCNeDWCI0vo",
    isLive: true,
  },
];

const OFF_CYCLE_GOV_STATES = new Set([
  "ANAMBRA",
  "BAYELSA",
  "EDO",
  "EKITI",
  "IMO",
  "KOGI",
  "ONDO",
  "OSUN",
]);

const PRESIDENTIAL_DATE = new Date("2027-01-16T08:30:00+01:00").getTime();

interface GeoState {
  geo_id: string;
  name: string;
}

export function SituationRoom() {
  const [channels, setChannels] =
    useState<BroadcastChannel[]>(FALLBACK_CHANNELS);
  const [activeChannelId, setActiveChannelId] = useState<string>("newscentral");
  const [tvPlaying, setTvPlaying] = useState<boolean>(false);
  const [tvCached, setTvCached] = useState<boolean>(false);

  const [news, setNews] = useState<NewsItem[]>([]);
  const [newsUpdatedAt, setNewsUpdatedAt] = useState<string>("");
  const [newsCached, setNewsCached] = useState<boolean>(false);
  const [civicOnly, setCivicOnly] = useState<boolean>(true);
  const [newsLoading, setNewsLoading] = useState<boolean>(true);

  const [states, setStates] = useState<GeoState[]>([]);
  const [focusState, setFocusState] = useState<GeoState | null>(null);
  const [radarLoading, setRadarLoading] = useState<boolean>(true);

  const [pulseReports, setPulseReports] = useState<UnitPulseReport[]>([]);
  const [pulseTotal, setPulseTotal] = useState<number>(0);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  // Inline Polling Unit Quick-Check state
  const [quickCode, setQuickCode] = useState<string>("");
  const [quickUnits, setQuickUnits] = useState<InecPollingUnit[]>([]);
  const [quickLoading, setQuickLoading] = useState<boolean>(false);
  const [quickSearched, setQuickSearched] = useState<boolean>(false);

  const handleQuickLookup = async (e: FormEvent) => {
    e.preventDefault();
    const q = quickCode.trim();
    if (q.length < 2) return;
    setQuickLoading(true);
    setQuickSearched(true);
    try {
      const res = await fetch(
        `/api/polling-units?q=${encodeURIComponent(q)}&limit=4`,
      );
      if (res.ok) {
        const data = (await res.json()) as { items?: InecPollingUnit[] };
        setQuickUnits(Array.isArray(data.items) ? data.items : []);
      }
    } catch {
      setQuickUnits([]);
    } finally {
      setQuickLoading(false);
    }
  };

  useEffect(() => {
    const diff = Math.max(0, PRESIDENTIAL_DATE - Date.now());
    setDaysLeft(Math.floor(diff / (1000 * 60 * 60 * 24)));
  }, []);

  const loadNews = useCallback(async (onlyCivic: boolean) => {
    setNewsLoading(true);
    try {
      const res = await fetch(`/api/news?civic=${onlyCivic ? "true" : "false"}`);
      if (!res.ok) return;
      const data = (await res.json()) as {
        updatedAt?: string;
        cached?: boolean;
        items?: NewsItem[];
      };
      setNews(Array.isArray(data.items) ? data.items : []);
      setNewsCached(Boolean(data.cached));
      if (data.updatedAt) setNewsUpdatedAt(data.updatedAt);
    } catch {
      // Ignore offline errors
    } finally {
      setNewsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews(civicOnly);
  }, [civicOnly, loadNews]);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/broadcasts")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (data: { channels?: BroadcastChannel[]; cached?: boolean } | null) => {
          if (
            !cancelled &&
            Array.isArray(data?.channels) &&
            data.channels.length > 0
          ) {
            setChannels(data.channels);
            setTvCached(Boolean(data.cached));
          }
        },
      )
      .catch(() => {
        // Keep fallback channels
      });

    fetch("/api/unit-pulse")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (data: { total?: number; reports?: UnitPulseReport[] } | null) => {
          if (!cancelled && data) {
            setPulseTotal(typeof data.total === "number" ? data.total : 0);
            setPulseReports(Array.isArray(data.reports) ? data.reports : []);
          }
        },
      )
      .catch(() => {
        // Ignore offline errors
      });

    fetch("/api/polling-units?mode=meta")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { states?: Array<{ code: string; name: string }> } | null) => {
        if (!cancelled && Array.isArray(data?.states)) {
          setStates(
            data.states.map((s) => ({
              geo_id: s.code,
              name: s.name,
            })),
          );
        }
        if (!cancelled) setRadarLoading(false);
      })
      .catch(() => {
        if (!cancelled) setRadarLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const pulseCountByState: Record<string, number> = {};
  for (const rep of pulseReports) {
    const key = rep.stateName.trim().toUpperCase();
    if (key) {
      pulseCountByState[key] = (pulseCountByState[key] || 0) + 1;
    }
  }

  const visibleNews = focusState
    ? news.filter((item) =>
        item.title.toLowerCase().includes(focusState.name.toLowerCase()),
      )
    : news;

  const visiblePulse = focusState
    ? pulseReports.filter(
        (rep) =>
          rep.stateName.trim().toLowerCase() === focusState.name.toLowerCase(),
      )
    : pulseReports;

  // 2027 State Readiness Index based purely on 2027 Live Field Pulse reports
  const rankedStates = states
    .map((st) => {
      const upper = st.name.toUpperCase();
      const stateReports = pulseReports.filter(
        (r) => r.stateName.trim().toUpperCase() === upper,
      );
      const bvasIssues = stateReports.filter(
        (r) => r.bvasStatus !== "working" || r.officialsPresent === "no",
      ).length;
      const readinessScore = Math.max(40, 100 - bvasIssues * 15);
      const ballotScope =
        upper === "FCT"
          ? "2027: FED + AREA COUNCIL"
          : OFF_CYCLE_GOV_STATES.has(upper)
            ? "2027: FED + ASSEMBLY"
            : "2027: FED + GOV";

      return {
        ...st,
        ballotScope,
        reportCount: stateReports.length,
        readinessScore,
      };
    })
    .sort((a, b) => a.readinessScore - b.readinessScore);

  const zoneSummaries = GEOPOLITICAL_ZONES.map((zone) => {
    let pulseCount = 0;
    let govRaces = 0;
    for (const stName of zone.states) {
      pulseCount += pulseReports.filter(
        (r) => r.stateName.trim().toUpperCase() === stName,
      ).length;
      if (stName !== "FCT" && !OFF_CYCLE_GOV_STATES.has(stName)) {
        govRaces += 1;
      }
    }
    return {
      ...zone,
      govRaces,
      pulseCount,
    };
  });

  const briefHeadlines = [...visibleNews]
    .sort(
      (a, b) =>
        b.confirmedSources - a.confirmedSources || b.credScore - a.credScore,
    )
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            Real-Time Civic Command Desk
          </p>
          <h1 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14] sm:text-4xl">
            2027 Election Situation Room
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Interactive 37-state 2027 ballot map, live Nigerian broadcasts, multi-source news wire, and field pulse telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 border border-[#0d1b14] bg-white px-3 py-1.5">
            <Focus className="h-3.5 w-3.5 text-[#006b3f]" aria-hidden="true" />
            <label
              htmlFor="situation-state-focus"
              className="font-mono text-[10px] font-bold uppercase text-slate-600"
            >
              Focus:
            </label>
            <select
              id="situation-state-focus"
              value={focusState?.geo_id || ""}
              onChange={(e) => {
                const found =
                  states.find((s) => s.geo_id === e.target.value) || null;
                setFocusState(found);
              }}
              className="cursor-pointer bg-transparent font-mono text-xs font-bold text-[#0d1b14] focus:outline-none"
            >
              <option value="">All Nigeria (37)</option>
              {states.map((st) => (
                <option key={st.geo_id} value={st.geo_id}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 border border-[#006b3f] bg-emerald-50 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#006b3f]">
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            Feeds Live
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="border border-[#0d1b14] bg-[#0d1b14] p-4 text-white">
          <dt className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            Countdown · Jan 16, 2027
          </dt>
          <dd className="font-mono mt-1 text-2xl font-extrabold tabular-nums">
            {daysLeft !== null ? `${daysLeft} DAYS` : "--"}
          </dd>
        </div>
        <div className="border border-[#0d1b14] bg-white p-4">
          <dt className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
            INEC Polling Units
          </dt>
          <dd className="font-mono mt-1 text-2xl font-extrabold tabular-nums text-[#0d1b14]">
            176,846
          </dd>
        </div>
        <div className="border border-[#0d1b14] bg-white p-4">
          <dt className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#b45309]">
            2027 Gov Races · Feb 6
          </dt>
          <dd className="font-mono mt-1 text-2xl font-extrabold tabular-nums text-[#b45309]">
            28 STATES
          </dd>
        </div>
        <div className="border border-[#0d1b14] bg-white p-4">
          <dt className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#006b3f]">
            Live Field Check-Ins
          </dt>
          <dd className="font-mono mt-1 text-2xl font-extrabold tabular-nums text-[#006b3f]">
            {pulseTotal}
          </dd>
        </div>
      </dl>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          {radarLoading ? (
            <div className="flex items-center gap-2 border border-[#0d1b14] bg-[#0a120e] p-8 font-mono text-xs text-emerald-300">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Loading 37-state 2027 map...
            </div>
          ) : (
            <NigeriaSituationMap
              states={states}
              pulseCountByState={pulseCountByState}
              selectedGeoId={focusState?.geo_id || null}
              onSelectState={(st) =>
                setFocusState((prev) =>
                  prev?.geo_id === st.geo_id ? null : st,
                )
              }
            />
          )}

          {focusState && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#006b3f] bg-white p-4 text-xs shadow-xs">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006b3f]">
                  Pinned 2027 State Focus
                </span>
                <p className="font-display text-base font-extrabold text-[#0d1b14]">
                  {focusState.name}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-600">
                  2027 Scope:{" "}
                  <strong className="text-[#006b3f]">
                    {focusState.name === "FCT"
                      ? "Federal + Area Council"
                      : OFF_CYCLE_GOV_STATES.has(focusState.name.toUpperCase())
                        ? "Federal + State Assembly"
                        : "Federal + Governorship"}
                  </strong>{" "}
                  · Live Pulse Check-Ins:{" "}
                  <strong className="text-[#0d1b14]">
                    {pulseCountByState[focusState.name.toUpperCase()] || 0}
                  </strong>
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFocusState(null)}
                  className="cursor-pointer border border-[#0d1b14]/30 bg-[#f4f3ee] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#0d1b14]"
                >
                  Clear Focus
                </button>
                <Link
                  href={`/locator?q=${encodeURIComponent(focusState.name)}`}
                  className="bg-[#006b3f] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-white hover:bg-[#033d27]"
                >
                  Open Units
                </Link>
              </div>
            </div>
          )}

          {(() => {
            const activeChannel =
              channels.find((c) => c.id === activeChannelId) || channels[0];
            return (
              <section className="border border-[#0d1b14] bg-[#0d1b14] text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-5 py-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                    <Tv className="h-4 w-4" aria-hidden="true" />
                    <span>Live Broadcast Monitor</span>
                    {activeChannel.isLive ? (
                      <span className="bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        LIVE
                      </span>
                    ) : (
                      <span className="bg-slate-700 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                        OFF AIR
                      </span>
                    )}
                    <span className="border border-white/20 px-1.5 py-0.5 text-[10px] text-slate-300">
                      {activeChannel.streamType === "hls"
                        ? "HLS · NO LOGIN"
                        : "YOUTUBE"}
                    </span>
                    <span className="border border-white/20 px-1.5 py-0.5 text-[10px] text-slate-300">
                      {tvCached ? "CACHED" : "FRESH"}
                    </span>
                  </div>
                  <div className="flex flex-wrap border border-white/20">
                    {channels.map((ch) => {
                      const active = activeChannel.id === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveChannelId(ch.id)}
                          className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                            active
                              ? "bg-[#006b3f] text-white"
                              : "bg-transparent text-slate-300 hover:bg-white/10"
                          }`}
                        >
                          {ch.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeChannel.streamType === "hls" && activeChannel.hlsUrl ? (
                  !tvPlaying ? (
                    <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#060c09] p-6 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                        READY WHEN YOU ARE · {activeChannel.name} (DIRECT HLS)
                      </p>
                      <p className="mt-2 max-w-md text-xs text-slate-400">
                        Direct broadcaster stream with zero YouTube login prompts on iPhone and desktop.
                      </p>
                      <button
                        type="button"
                        onClick={() => setTvPlaying(true)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#006b3f] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#044e32]"
                      >
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                        Play Live Feed
                      </button>
                    </div>
                  ) : (
                    <HlsVideoPlayer
                      key={activeChannel.hlsUrl}
                      src={activeChannel.hlsUrl}
                      title={`${activeChannel.name} Live Stream`}
                    />
                  )
                ) : !activeChannel.isLive || !activeChannel.liveVideoId ? (
                  <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#060c09] p-6 text-center">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-300">
                      {activeChannel.name} IS CURRENTLY OFF AIR
                    </p>
                    <p className="mt-2 max-w-md text-xs text-slate-400">
                      This broadcaster rotates scheduled live streams rather than running a 24/7 stream. Check their YouTube live page directly.
                    </p>
                    <a
                      href={activeChannel.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 border border-emerald-400 bg-[#006b3f] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white hover:bg-[#044e32]"
                    >
                      Check {activeChannel.name} on YouTube
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : !tvPlaying ? (
                  <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#060c09] p-6 text-center">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                      READY WHEN YOU ARE · {activeChannel.name}
                    </p>
                    <p className="mt-2 max-w-md text-xs text-slate-400">
                      Lazy-load mode keeps this dashboard fast until you choose to stream live video.
                    </p>
                    <button
                      type="button"
                      onClick={() => setTvPlaying(true)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#006b3f] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#044e32]"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      Play Live Feed
                    </button>
                  </div>
                ) : (
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      key={activeChannel.liveVideoId}
                      src={`https://www.youtube-nocookie.com/embed/${activeChannel.liveVideoId}?autoplay=1&rel=0`}
                      title={`${activeChannel.name} Live Stream`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-2.5 text-xs text-slate-300">
                  <span className="font-medium">
                    {activeChannel.name} · Live Stream
                  </span>
                  <div className="flex items-center gap-4">
                    {tvPlaying && (
                      <button
                        type="button"
                        onClick={() => setTvPlaying(false)}
                        className="cursor-pointer font-mono text-[11px] font-bold text-slate-300 hover:text-white"
                      >
                        Pause Embed
                      </button>
                    )}
                    <a
                      href={activeChannel.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-emerald-300 hover:underline"
                    >
                      Open on YouTube
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </section>
            );
          })()}

          <section className="border border-[#0d1b14] bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
              <div className="flex items-center gap-2">
                <Compass
                  className="h-4 w-4 text-[#006b3f]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-lg font-extrabold text-[#0d1b14]">
                  6-Geopolitical-Zone 2027 Overview
                </h2>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
                36 States + FCT
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {zoneSummaries.map((zone) => (
                <div
                  key={zone.id}
                  className="border border-[#0d1b14]/20 bg-[#f4f3ee]/60 p-3.5"
                >
                  <div className="flex items-center justify-between border-b border-[#0d1b14]/10 pb-2">
                    <span className="font-display text-sm font-extrabold text-[#0d1b14]">
                      {zone.name}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#006b3f]">
                      {zone.states.length} STATES
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-600">
                      Gov Races: <strong className="text-[#0d1b14]">{zone.govRaces}</strong>
                    </span>
                    <span className="text-slate-600">
                      Pulse: <strong className="text-[#006b3f]">{zone.pulseCount}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-[#0d1b14] bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
              <div className="flex items-center gap-2">
                <Search
                  className="h-4 w-4 text-[#006b3f]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-lg font-extrabold text-[#0d1b14]">
                  Inline Polling Unit Quick-Check
                </h2>
              </div>
              <Link
                href="/locator"
                className="font-mono text-[11px] font-bold uppercase text-[#006b3f] hover:underline"
              >
                Full Locator
              </Link>
            </div>

            <form onSubmit={handleQuickLookup} className="flex gap-2">
              <input
                type="text"
                value={quickCode}
                onChange={(e) => setQuickCode(e.target.value)}
                placeholder="Enter unit name or INEC code (e.g. 24/11/01/001 or Alausa)"
                aria-label="Quick polling unit lookup"
                className="min-h-[42px] flex-1 border border-[#0d1b14]/30 bg-[#f4f3ee]/50 px-3 py-2 font-mono text-xs font-semibold text-[#0d1b14] placeholder:font-sans placeholder:font-normal focus:border-[#006b3f] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={quickLoading}
                className="min-h-[42px] cursor-pointer bg-[#0d1b14] px-4 py-2 font-mono text-xs font-bold uppercase text-white transition-colors hover:bg-[#006b3f] disabled:opacity-60"
              >
                {quickLoading ? "Checking..." : "Check"}
              </button>
            </form>

            {quickSearched && !quickLoading && (
              <div className="mt-3 space-y-2">
                {quickUnits.length === 0 ? (
                  <p className="font-mono text-xs text-slate-500">
                    No matching polling units found. Try an INEC code like 24/11/01/001.
                  </p>
                ) : (
                  quickUnits.map((unit) => (
                    <div
                      key={unit.full_code}
                      className="flex flex-wrap items-center justify-between gap-2 border border-[#0d1b14]/15 bg-[#f4f3ee]/50 p-3 text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-[#006b3f]">
                          {unit.full_code}
                        </span>
                        <p className="font-bold text-[#0d1b14]">{unit.name}</p>
                        <p className="text-[11px] text-slate-600">
                          {unit.ward_name} · {unit.lga_name}, {unit.state_name}
                        </p>
                      </div>
                      <Link
                        href={`/locator?q=${encodeURIComponent(unit.full_code)}`}
                        className="border border-[#006b3f] bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#006b3f] hover:bg-[#006b3f] hover:text-white"
                      >
                        Open Pass
                      </Link>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <section className="border border-[#0d1b14] bg-[#033d27] p-5 text-white">
            <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <FileText
                  className="h-4 w-4 text-emerald-300"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-extrabold text-white">
                  Synthesized Election Brief
                </h2>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                {focusState ? focusState.name : "NATIONAL"}
              </span>
            </div>

            {briefHeadlines.length === 0 ? (
              <p className="text-xs text-emerald-100/80">
                No headlines available for the current filter. Clear State Focus or toggle Civic Filter off to build the brief.
              </p>
            ) : (
              <ol className="space-y-2.5">
                {briefHeadlines.map((item, idx) => (
                  <li key={item.link} className="text-xs leading-relaxed">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2 text-emerald-50/95 hover:text-white"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold text-emerald-300">
                        [{idx + 1}]
                      </span>
                      <span className="group-hover:underline">
                        {item.title}{" "}
                        <span className="font-mono text-[10px] text-emerald-300/85">
                          ({item.source} · CRED {item.credScore})
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <div className="border border-[#0d1b14] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0d1b14] bg-[#eae8e0] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Newspaper
                  className="h-4 w-4 text-[#006b3f]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-extrabold text-[#0d1b14]">
                  Nigeria News Wire
                </h2>
                <span className="border border-[#0d1b14]/20 bg-white px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-slate-600">
                  {newsCached ? "CACHED" : "FRESH"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={civicOnly}
                  onClick={() => setCivicOnly((v) => !v)}
                  className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                    civicOnly
                      ? "border-[#006b3f] bg-[#006b3f] text-white"
                      : "border-[#0d1b14]/30 bg-white text-[#0d1b14]"
                  }`}
                >
                  {civicOnly ? "Civic Filter ON" : "All Headlines"}
                </button>
                <button
                  type="button"
                  onClick={() => loadNews(civicOnly)}
                  aria-label="Refresh news wire"
                  className="cursor-pointer border border-[#0d1b14]/30 bg-white p-1.5 text-[#0d1b14] hover:bg-[#0d1b14] hover:text-white"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${newsLoading ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="max-h-[460px] divide-y divide-[#0d1b14]/10 overflow-y-auto">
              {newsLoading && visibleNews.length === 0 ? (
                <div className="flex items-center gap-2 p-6 font-mono text-xs text-slate-600">
                  <Loader2
                    className="h-4 w-4 animate-spin text-[#006b3f]"
                    aria-hidden="true"
                  />
                  Fetching Nigerian news feeds...
                </div>
              ) : visibleNews.length === 0 ? (
                <div className="p-6 text-xs text-slate-600">
                  {focusState
                    ? `No headlines currently mention ${focusState.name}. Clear State Focus or toggle Civic Filter off.`
                    : "No civic-filtered headlines matched right now. Toggle Civic Filter off to view all latest headlines."}
                </div>
              ) : (
                visibleNews.map((item, idx) => (
                  <a
                    key={`${item.link}-${idx}`}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 transition-colors hover:bg-[#f4f3ee]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="bg-[#0d1b14] px-2 py-0.5 font-bold uppercase text-white">
                          {item.source}
                        </span>
                        <span className="border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-bold text-slate-700">
                          CRED {item.credScore}
                        </span>
                        {item.confirmedSources > 1 ? (
                          <span className="inline-flex items-center gap-0.5 bg-emerald-100 px-1.5 py-0.5 font-bold uppercase text-[#006b3f]">
                            <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                            {item.confirmedSources} Sources
                          </span>
                        ) : (
                          <span className="bg-slate-100 px-1.5 py-0.5 font-semibold uppercase text-slate-500">
                            Single Outlet
                          </span>
                        )}
                      </div>
                      {item.pubDate && (
                        <span className="text-slate-500">
                          {new Date(item.pubDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <p className="font-display mt-2 text-sm font-bold leading-snug text-[#0d1b14]">
                      {item.title}
                    </p>
                  </a>
                ))
              )}
            </div>

            {newsUpdatedAt && (
              <div className="flex items-center justify-between border-t border-[#0d1b14]/15 bg-[#f4f3ee] px-4 py-2 font-mono text-[10px] text-slate-600">
                <span className="flex items-center gap-1">
                  <Activity
                    className="h-3 w-3 text-[#006b3f]"
                    aria-hidden="true"
                  />
                  5m Server Cache
                </span>
                <span>
                  Updated {new Date(newsUpdatedAt).toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>

          <section className="border border-[#0d1b14] bg-white p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 text-[#006b3f]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-extrabold text-[#0d1b14]">
                  2027 State Readiness Index
                </h2>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
                Live Field Pulse
              </span>
            </div>

            <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
              {rankedStates.slice(0, 12).map((st) => (
                <button
                  key={st.geo_id}
                  type="button"
                  onClick={() => setFocusState({ geo_id: st.geo_id, name: st.name })}
                  className="block w-full cursor-pointer border border-[#0d1b14]/15 bg-[#f4f3ee]/50 p-2.5 text-left transition-colors hover:border-[#0d1b14]"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#0d1b14]">{st.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500">
                        {st.ballotScope}
                        {st.reportCount > 0 ? ` · ${st.reportCount} PULSE` : ""}
                      </span>
                      <span
                        className={`font-extrabold ${
                          st.readinessScore < 75
                            ? "text-[#b45309]"
                            : "text-[#006b3f]"
                        }`}
                      >
                        {st.readinessScore}/100
                      </span>
                    </div>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-slate-200">
                    <div
                      className={
                        st.readinessScore < 75 ? "h-full bg-[#b45309]" : "h-full bg-[#006b3f]"
                      }
                      style={{ width: `${st.readinessScore}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="border border-[#0d1b14] bg-white p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
              <div className="flex items-center gap-2">
                <Activity
                  className="h-4 w-4 text-[#006b3f]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-extrabold text-[#0d1b14]">
                  Live Field Pulse Feed
                </h2>
              </div>
              <Link
                href="/results#unit-pulse"
                className="font-mono text-[11px] font-bold uppercase text-[#006b3f] hover:underline"
              >
                Submit Report
              </Link>
            </div>

            {visiblePulse.length === 0 ? (
              <p className="text-xs text-slate-600">
                No field check-ins yet{focusState ? ` for ${focusState.name}` : ""}. Submit a polling unit report on the Results & Pulse page to see live updates here.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {visiblePulse.slice(0, 5).map((rep) => (
                  <li
                    key={rep.id}
                    className="border border-[#0d1b14]/15 bg-[#f4f3ee]/60 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-bold text-[#006b3f]">
                        {rep.unitCode}
                      </span>
                      <span className="text-slate-500">
                        {new Date(rep.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-[#0d1b14]">
                      Officials: {rep.officialsPresent === "yes" ? "On Ground" : "Absent"} · BVAS: {rep.bvasStatus} · Queue: {rep.queueLevel}
                    </p>
                    {rep.note && (
                      <p className="mt-0.5 text-slate-600">{rep.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="border border-[#0d1b14] bg-white p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
              <div className="flex items-center gap-2">
                <CalendarClock
                  className="h-4 w-4 text-[#006b3f]"
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-extrabold text-[#0d1b14]">
                  2027 Election Milestones
                </h2>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
                INEC Schedule
              </span>
            </div>

            <ol className="space-y-3">
              {ELECTION_MILESTONES_2027.map((m) => (
                <li
                  key={m.phase}
                  className="border-l-2 border-[#006b3f] pl-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-[#0d1b14]">
                      {m.phase}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold uppercase ${
                        m.status === "active"
                          ? "bg-emerald-100 px-1.5 py-0.5 text-[#006b3f]"
                          : "bg-slate-100 px-1.5 py-0.5 text-slate-600"
                      }`}
                    >
                      {m.window}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {m.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}
