"use client";

import { useState } from "react";
import { Layers, MapPin } from "lucide-react";
import {
  NIGERIA_MAP_VIEWBOX,
  NIGERIA_STATE_SHAPES,
} from "@/data/nigeriaSvgMap";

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

function normalizeStateKey(name: string): string {
  const upper = name.trim().toUpperCase();
  if (upper === "FEDERAL CAPITAL TERRITORY" || upper === "ABUJA") return "FCT";
  if (upper === "NASSARAWA") return "NASARAWA";
  return upper;
}

function get2027Scope(normName: string): {
  label: string;
  fill: string;
} {
  if (normName === "FCT") {
    return { label: "Fed + Area Council", fill: "#0369a1" };
  }
  if (OFF_CYCLE_GOV_STATES.has(normName)) {
    return { label: "Fed + Assembly (Off-Cycle Gov)", fill: "#b45309" };
  }
  return { label: "Fed + Governorship", fill: "#15803d" };
}

const MOBILE_QUICK_STATES = ["LAGOS", "FCT", "KANO", "RIVERS", "OYO", "BORNO"];

export interface NigeriaSituationMapProps {
  states: Array<{ geo_id: string; name: string }>;
  pulseCountByState: Record<string, number>;
  selectedGeoId: string | null;
  onSelectState: (state: { geo_id: string; name: string }) => void;
}

export function NigeriaSituationMap({
  states,
  pulseCountByState,
  selectedGeoId,
  onSelectState,
}: NigeriaSituationMapProps) {
  const [showBallots, setShowBallots] = useState<boolean>(true);
  const [showPulse, setShowPulse] = useState<boolean>(true);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const stateByNormName = new Map<string, { geo_id: string; name: string }>();
  for (const st of states) {
    stateByNormName.set(normalizeStateKey(st.name), st);
  }

  const selectedState = states.find((s) => s.geo_id === selectedGeoId) || null;
  const selectedNorm = selectedState
    ? normalizeStateKey(selectedState.name)
    : "";
  const selectedScope = selectedNorm ? get2027Scope(selectedNorm) : null;
  const selectedPulseCount = selectedNorm
    ? pulseCountByState[selectedNorm] || 0
    : 0;

  return (
    <section className="border border-[#0d1b14] bg-[#0a120e] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Nigeria 2027 Situation Map · 37 States</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Layers className="mr-1 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <button
            type="button"
            aria-pressed={showBallots}
            onClick={() => setShowBallots((v) => !v)}
            className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
              showBallots
                ? "border-emerald-400 bg-emerald-950 text-emerald-200"
                : "border-white/20 text-slate-400"
            }`}
          >
            2027 Ballots
          </button>
          <button
            type="button"
            aria-pressed={showPulse}
            onClick={() => setShowPulse((v) => !v)}
            className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
              showPulse
                ? "border-sky-400 bg-sky-950/60 text-sky-200"
                : "border-white/20 text-slate-400"
            }`}
          >
            Field Pulse
          </button>
        </div>
      </div>

      <div className="relative w-full overflow-hidden bg-[#060c09] p-3 sm:p-5">
        <svg
          viewBox={NIGERIA_MAP_VIEWBOX}
          className="mx-auto h-auto max-h-[460px] w-full select-none"
          role="img"
          aria-label="Interactive Nigeria 37-state 2027 election map"
        >
          <g>
            {NIGERIA_STATE_SHAPES.map((shape) => {
              const norm = normalizeStateKey(shape.name);
              const matchedState = stateByNormName.get(norm);
              const geoId = matchedState?.geo_id;
              const scope = get2027Scope(norm);
              const pulseCount = pulseCountByState[norm] || 0;
              const isSelected = Boolean(geoId && selectedGeoId === geoId);

              const fill = showBallots
                ? scope.fill
                : isSelected
                  ? "#047857"
                  : "#1e293b";

              let stroke = "#060c09";
              let strokeWidth = 1.2;

              if (isSelected) {
                stroke = "#ffffff";
                strokeWidth = 3;
              } else if (showPulse && pulseCount > 0) {
                stroke = "#38bdf8";
                strokeWidth = 2.4;
              }

              return (
                <path
                  key={shape.id}
                  d={shape.path}
                  fill={fill}
                  fillOpacity={isSelected ? 1 : 0.88}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                  onMouseEnter={() =>
                    setHoveredName(
                      `${matchedState?.name || shape.name} — ${scope.label}${
                        pulseCount > 0 ? ` · ${pulseCount} pulse` : ""
                      }`,
                    )
                  }
                  onMouseLeave={() => setHoveredName(null)}
                  onClick={() => {
                    if (matchedState) {
                      onSelectState(matchedState);
                    }
                  }}
                  className="cursor-pointer transition-opacity hover:opacity-100"
                >
                  <title>
                    {matchedState?.name || shape.name} — {scope.label}
                  </title>
                </path>
              );
            })}
          </g>

          <g className="pointer-events-none">
            {NIGERIA_STATE_SHAPES.map((shape) => {
              const norm = normalizeStateKey(shape.name);
              const matchedState = stateByNormName.get(norm);
              const geoId = matchedState?.geo_id;
              const isSelected = Boolean(geoId && selectedGeoId === geoId);

              return (
                <text
                  key={`label-${shape.id}`}
                  x={shape.cx}
                  y={shape.cy + 4}
                  textAnchor="middle"
                  fill={isSelected ? "#ffffff" : "rgba(255,255,255,0.94)"}
                  stroke="#060c09"
                  strokeWidth={3}
                  paintOrder="stroke"
                  fontSize="12"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {shape.abbr}
                </text>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="flex min-h-[48px] items-center border-t border-white/15 bg-[#0b1610] px-5 py-2.5">
        {selectedState && selectedScope ? (
          <div className="flex w-full flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono">
              <span className="bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase text-[#060c09]">
                SELECTED
              </span>
              <span className="font-bold text-white">{selectedState.name}</span>
              <span className="text-emerald-300">{selectedScope.label}</span>
              <span className="text-slate-300">
                Pulse: <strong className="text-sky-300">{selectedPulseCount}</strong>
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              {hoveredName ? `Hover: ${hoveredName}` : "Tap state again to clear"}
            </span>
          </div>
        ) : hoveredName ? (
          <div className="flex w-full items-center justify-between gap-2 font-mono text-xs">
            <span className="font-bold text-emerald-300">{hoveredName}</span>
            <span className="text-[10px] text-slate-400">
              Click state to pin focus
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-bold uppercase text-slate-400">
              Tap map or quick-pick:
            </span>
            {MOBILE_QUICK_STATES.map((name) => {
              const st = stateByNormName.get(name);
              if (!st) return null;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => onSelectState(st)}
                  className="cursor-pointer border border-white/20 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-200 hover:border-emerald-400 hover:text-white"
                >
                  {st.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-[#07110c] px-5 py-2.5 font-mono text-[10px] text-slate-300">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#15803d]" />
            Fed + Governorship (28)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#b45309]" />
            Fed + Assembly Only (8)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0369a1]" />
            FCT Area Council (1)
          </span>
        </div>
        <span className="text-slate-400">
          Blue Border = Live 2027 Field Pulse
        </span>
      </div>
    </section>
  );
}
