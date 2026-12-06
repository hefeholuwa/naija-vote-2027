import { NextRequest, NextResponse } from "next/server";
import {
  states,
  lgas,
  wards,
  pollingUnits,
  findByCode,
  resolve,
  PollingUnit,
} from "nigeria-inec-geo";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode");
  const state = searchParams.get("state")?.trim() || "";
  const lga = searchParams.get("lga")?.trim() || "";
  const ward = searchParams.get("ward")?.trim() || "";
  const q = searchParams.get("q")?.trim() || "";
  const page = Math.max(
    1,
    Number.parseInt(searchParams.get("page") || "1", 10) || 1,
  );
  const limit = Math.min(
    60,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "24", 10) || 24),
  );

  if (mode === "meta") {
    const stateList = states().map((s) => ({ code: s.code, name: s.name }));
    const lgaList = state
      ? lgas({ state }).map((l) => ({ code: l.code, name: l.name }))
      : [];
    const wardList =
      state && lga
        ? wards({ state, lga }).map((w) => ({ code: w.code, name: w.name }))
        : [];

    return NextResponse.json({
      states: stateList,
      lgas: lgaList,
      wards: wardList,
    });
  }

  // Direct INEC code lookup (supports both 24/11/01/001 and 24-11-01-001)
  const normalizedCode = q.replaceAll("-", "/");
  if (/^\d{2}\/\d{2}\/\d{2}\/\d{3}$/.test(normalizedCode)) {
    const found = findByCode(normalizedCode) as PollingUnit | undefined;
    if (found && "full_code" in found) {
      return NextResponse.json({
        items: [found],
        total: 1,
        page: 1,
        totalPages: 1,
      });
    }
    return NextResponse.json({
      items: [],
      total: 0,
      page: 1,
      totalPages: 1,
    });
  }

  // Require at least a state or a 2+ char search query
  if (!state && q.length < 2) {
    return NextResponse.json({
      items: [],
      total: 0,
      page: 1,
      totalPages: 1,
      requiresFilter: true,
    });
  }

  const filter: { state?: string; lga?: string; ward?: string } = {};
  if (state) filter.state = state;
  if (lga) filter.lga = lga;
  if (ward) filter.ward = ward;

  let matched = pollingUnits(
    Object.keys(filter).length > 0 ? filter : undefined,
  );
  let fuzzyInfo: {
    resolvedName?: string;
    method?: string;
    candidates?: Array<{ name: string; code: string; score: number }>;
  } | null = null;

  if (q) {
    const needle = q.toLowerCase();
    const directMatches = matched.filter(
      (pu) =>
        pu.name.toLowerCase().includes(needle) ||
        pu.full_code.toLowerCase().includes(needle) ||
        pu.ward_name.toLowerCase().includes(needle) ||
        pu.lga_name.toLowerCase().includes(needle) ||
        (pu.location && pu.location.toLowerCase().includes(needle)),
    );

    if (directMatches.length > 0) {
      matched = directMatches;
    } else {
      // Fall back to nigeria-inec-geo fuzzy resolver
      const scopeLevel =
        state && lga && ward
          ? "pollingUnit"
          : state && lga
            ? "ward"
            : state
              ? "lga"
              : "state";

      const res = resolve(q, {
        level: scopeLevel,
        ...(state ? { state } : {}),
        ...(lga ? { lga } : {}),
        ...(ward ? { ward } : {}),
        threshold: 0.65,
      });

      if (res.matched && res.match) {
        const m = res.match as {
          code: string;
          name: string;
          full_code?: string;
          lga_code?: string;
          state_code?: string;
        };

        if (m.full_code) {
          matched = [res.match as PollingUnit];
        } else if (m.lga_code && m.state_code) {
          // Resolved to a Ward
          matched = pollingUnits({
            state: m.state_code,
            lga: m.lga_code,
            ward: m.code,
          });
        } else if (m.state_code) {
          // Resolved to an LGA
          matched = pollingUnits({ state: m.state_code, lga: m.code });
        } else {
          // Resolved to a State
          matched = pollingUnits({ state: m.code });
        }
        fuzzyInfo = {
          resolvedName: m.name,
          method: res.method,
        };
      } else {
        matched = [];
        if (res.candidates && res.candidates.length > 0) {
          fuzzyInfo = {
            method: res.method,
            candidates: res.candidates.slice(0, 4),
          };
        }
      }
    }
  }

  const total = matched.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = matched.slice(start, start + limit);

  return NextResponse.json({
    items,
    total,
    page: safePage,
    totalPages,
    ...(fuzzyInfo ? { fuzzy: fuzzyInfo } : {}),
  });
}
