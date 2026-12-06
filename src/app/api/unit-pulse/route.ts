import { NextRequest, NextResponse } from "next/server";

export interface UnitPulseReport {
  id: string;
  unitCode: string;
  unitName: string;
  stateName: string;
  officialsPresent: "yes" | "no";
  bvasStatus: "working" | "delayed" | "issue";
  queueLevel: "short" | "moderate" | "long";
  note: string;
  createdAt: string;
}

const MAX_REPORTS = 500;
const pulseStore: UnitPulseReport[] = [];

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = (searchParams.get("code") || "").trim().replaceAll("-", "/");

  const filtered = code
    ? pulseStore.filter((r) => r.unitCode === code)
    : pulseStore.slice(0, 12);

  const total = filtered.length;
  const officialsYes = filtered.filter(
    (r) => r.officialsPresent === "yes",
  ).length;
  const bvasWorking = filtered.filter((r) => r.bvasStatus === "working").length;

  return NextResponse.json({
    code: code || null,
    total,
    summary: {
      officialsYesPct: total > 0 ? Math.round((officialsYes / total) * 100) : null,
      bvasWorkingPct: total > 0 ? Math.round((bvasWorking / total) * 100) : null,
      latestQueue: filtered[0]?.queueLevel || null,
    },
    reports: filtered.slice(0, 10),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<UnitPulseReport>;
    const unitCode = (body.unitCode || "").trim().replaceAll("-", "/");

    if (!/^\d{2}\/\d{2}\/\d{2}\/\d{3}$/.test(unitCode)) {
      return NextResponse.json(
        { error: "Enter a valid INEC polling unit code (e.g. 24/11/01/001)." },
        { status: 400 },
      );
    }

    const officialsPresent =
      body.officialsPresent === "yes" || body.officialsPresent === "no"
        ? body.officialsPresent
        : null;
    const bvasStatus =
      body.bvasStatus === "working" ||
      body.bvasStatus === "delayed" ||
      body.bvasStatus === "issue"
        ? body.bvasStatus
        : null;
    const queueLevel =
      body.queueLevel === "short" ||
      body.queueLevel === "moderate" ||
      body.queueLevel === "long"
        ? body.queueLevel
        : null;

    if (!officialsPresent || !bvasStatus || !queueLevel) {
      return NextResponse.json(
        { error: "Select officials presence, BVAS status, and queue level." },
        { status: 400 },
      );
    }

    const report: UnitPulseReport = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      unitCode,
      unitName: (body.unitName || "Polling Unit").trim().slice(0, 100),
      stateName: (body.stateName || "").trim().slice(0, 40),
      officialsPresent,
      bvasStatus,
      queueLevel,
      note: (body.note || "").trim().slice(0, 180),
      createdAt: new Date().toISOString(),
    };

    pulseStore.unshift(report);
    if (pulseStore.length > MAX_REPORTS) {
      pulseStore.length = MAX_REPORTS;
    }

    return NextResponse.json({ ok: true, report }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
