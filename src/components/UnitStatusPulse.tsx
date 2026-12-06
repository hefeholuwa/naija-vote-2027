"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Activity, CheckCircle2, Loader2, Send } from "lucide-react";
import type { InecPollingUnit } from "@/components/PollingUnitLocator";
import type { UnitPulseReport } from "@/app/api/unit-pulse/route";

const STORAGE_KEY = "naijavote_saved_pu_v2";

interface PulseResponse {
  total: number;
  summary: {
    officialsYesPct: number | null;
    bvasWorkingPct: number | null;
    latestQueue: string | null;
  };
  reports: UnitPulseReport[];
}

export function UnitStatusPulse() {
  const [savedUnit, setSavedUnit] = useState<InecPollingUnit | null>(null);
  const [unitCode, setUnitCode] = useState<string>("");
  const [officialsPresent, setOfficialsPresent] = useState<"yes" | "no">("yes");
  const [bvasStatus, setBvasStatus] = useState<"working" | "delayed" | "issue">(
    "working",
  );
  const [queueLevel, setQueueLevel] = useState<"short" | "moderate" | "long">(
    "short",
  );
  const [note, setNote] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [pulseData, setPulseData] = useState<PulseResponse | null>(null);

  const fetchPulse = useCallback(async (codeToFetch: string) => {
    try {
      const qs = codeToFetch.trim()
        ? `?code=${encodeURIComponent(codeToFetch.trim())}`
        : "";
      const res = await fetch(`/api/unit-pulse${qs}`);
      if (!res.ok) return;
      const data = (await res.json()) as PulseResponse;
      setPulseData(data);
    } catch {
      // Ignore offline fetch error
    }
  }, []);

  useEffect(() => {
    const syncSaved = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as InecPollingUnit;
          setSavedUnit(parsed);
          setUnitCode((prev) => prev || parsed.full_code);
        } else {
          setSavedUnit(null);
        }
      } catch {
        // Ignore storage errors
      }
    };

    syncSaved();
    window.addEventListener("storage", syncSaved);
    return () => window.removeEventListener("storage", syncSaved);
  }, []);

  useEffect(() => {
    fetchPulse(unitCode);
  }, [unitCode, fetchPulse]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);

    try {
      const res = await fetch("/api/unit-pulse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unitCode,
          unitName: savedUnit?.full_code === unitCode ? savedUnit.name : "Polling Unit",
          stateName: savedUnit?.full_code === unitCode ? savedUnit.state_name : "",
          officialsPresent,
          bvasStatus,
          queueLevel,
          note,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatusMsg({
          type: "err",
          text: data.error || "Could not submit status report.",
        });
      } else {
        setStatusMsg({
          type: "ok",
          text: `Status check-in recorded for ${unitCode}.`,
        });
        setNote("");
        await fetchPulse(unitCode);
      }
    } catch {
      setStatusMsg({
        type: "err",
        text: "Network unavailable. Connect to submit a live unit check-in.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="unit-pulse" className="scroll-mt-20">
      <div className="mb-6 flex flex-col gap-3 border-b-2 border-[#0d1b14] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#006b3f]">
            05 / Live Field Pulse
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0d1b14]">
            Polling Unit Status Pulse
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Check or report INEC arrival, BVAS readiness, and queue length for any polling unit code.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="border border-[#0d1b14] bg-white p-6 lg:col-span-6"
        >
          <div className="mb-4 flex items-center gap-2 border-b border-[#0d1b14]/15 pb-3">
            <Activity className="h-4 w-4 text-[#006b3f]" aria-hidden="true" />
            <h3 className="font-display text-lg font-extrabold text-[#0d1b14]">
              Submit 10-Second Unit Check-In
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="pulse-unit-code"
                className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
              >
                INEC Polling Unit Code
              </label>
              <input
                id="pulse-unit-code"
                type="text"
                value={unitCode}
                onChange={(e) => setUnitCode(e.target.value)}
                placeholder="e.g. 24/11/01/001"
                className="min-h-[42px] w-full border border-[#0d1b14]/30 bg-[#f4f3ee]/50 px-3 py-2 font-mono text-sm font-semibold text-[#0d1b14] focus:border-[#006b3f] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  INEC Officials
                </p>
                <div className="flex border border-[#0d1b14]/25">
                  {(["yes", "no"] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={officialsPresent === val}
                      onClick={() => setOfficialsPresent(val)}
                      className={`min-h-[38px] flex-1 cursor-pointer font-mono text-xs font-bold uppercase ${
                        officialsPresent === val
                          ? "bg-[#006b3f] text-white"
                          : "bg-white text-slate-700 hover:bg-[#eae8e0]"
                      }`}
                    >
                      {val === "yes" ? "On Ground" : "Absent"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  BVAS Machine
                </p>
                <div className="flex border border-[#0d1b14]/25">
                  {(["working", "delayed", "issue"] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={bvasStatus === val}
                      onClick={() => setBvasStatus(val)}
                      className={`min-h-[38px] flex-1 cursor-pointer font-mono text-[11px] font-bold uppercase ${
                        bvasStatus === val
                          ? "bg-[#0d1b14] text-white"
                          : "bg-white text-slate-700 hover:bg-[#eae8e0]"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  Queue Length
                </p>
                <div className="flex border border-[#0d1b14]/25">
                  {(["short", "moderate", "long"] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={queueLevel === val}
                      onClick={() => setQueueLevel(val)}
                      className={`min-h-[38px] flex-1 cursor-pointer font-mono text-[11px] font-bold uppercase ${
                        queueLevel === val
                          ? "bg-[#b45309] text-white"
                          : "bg-white text-slate-700 hover:bg-[#eae8e0]"
                      }`}
                    >
                      {val === "moderate" ? "Med" : val}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="pulse-note"
                className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700"
              >
                Optional Field Note (Max 180 chars)
              </label>
              <input
                id="pulse-note"
                type="text"
                maxLength={180}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Accreditation started smoothly at 8:35 AM"
                className="min-h-[42px] w-full border border-[#0d1b14]/30 bg-[#f4f3ee]/50 px-3 py-2 text-sm text-[#0d1b14] focus:border-[#006b3f] focus:bg-white focus:outline-none"
              />
            </div>

            {statusMsg && (
              <div
                role="status"
                className={`border-l-4 px-3.5 py-2.5 text-xs font-semibold ${
                  statusMsg.type === "ok"
                    ? "border-[#006b3f] bg-emerald-50 text-emerald-950"
                    : "border-red-600 bg-red-50 text-red-900"
                }`}
              >
                {statusMsg.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-[#006b3f] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#033d27] disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              Post Unit Check-In
            </button>
          </div>
        </form>

        <div className="border border-[#0d1b14] bg-white p-6 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between border-b border-[#0d1b14]/15 pb-3">
            <h3 className="font-display text-lg font-extrabold text-[#0d1b14]">
              {unitCode ? `Recent Reports · ${unitCode}` : "Latest Nationwide Reports"}
            </h3>
            <span className="font-mono text-xs font-bold text-[#006b3f]">
              {pulseData ? `${pulseData.total} CHECK-INS` : "--"}
            </span>
          </div>

          {pulseData && pulseData.total > 0 ? (
            <>
              <dl className="mb-4 grid grid-cols-3 border border-[#0d1b14]/15 bg-[#f4f3ee] text-center">
                <div className="border-r border-[#0d1b14]/15 p-3">
                  <dd className="font-mono text-lg font-extrabold text-[#006b3f]">
                    {pulseData.summary.officialsYesPct ?? "--"}%
                  </dd>
                  <dt className="font-mono text-[10px] uppercase text-slate-600">
                    Officials Present
                  </dt>
                </div>
                <div className="border-r border-[#0d1b14]/15 p-3">
                  <dd className="font-mono text-lg font-extrabold text-[#0d1b14]">
                    {pulseData.summary.bvasWorkingPct ?? "--"}%
                  </dd>
                  <dt className="font-mono text-[10px] uppercase text-slate-600">
                    BVAS Working
                  </dt>
                </div>
                <div className="p-3">
                  <dd className="font-mono text-lg font-extrabold uppercase text-[#b45309]">
                    {pulseData.summary.latestQueue ?? "--"}
                  </dd>
                  <dt className="font-mono text-[10px] uppercase text-slate-600">
                    Latest Queue
                  </dt>
                </div>
              </dl>

              <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {pulseData.reports.map((rep) => (
                  <li
                    key={rep.id}
                    className="border border-[#0d1b14]/15 bg-[#f4f3ee]/50 p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[#006b3f]">
                        {rep.unitCode}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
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
                      <p className="mt-1 text-slate-600">{rep.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="border border-dashed border-[#0d1b14]/25 bg-[#f4f3ee]/60 p-8 text-center">
              <CheckCircle2
                className="mx-auto h-6 w-6 text-[#006b3f]"
                aria-hidden="true"
              />
              <p className="mt-2 font-display text-sm font-bold text-[#0d1b14]">
                No field check-ins recorded yet
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Submit a unit status check-in on the left to test the live feed for your polling unit code.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
