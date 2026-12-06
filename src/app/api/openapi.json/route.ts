import { NextResponse } from "next/server";

export async function GET() {
  const spec = {
    openapi: "3.0.3",
    info: {
      title: "NaijaVote 2027 Civic API",
      version: "1.0.0",
      description:
        "Non-partisan Nigerian 2027 election civic endpoints for polling unit lookup, live unit status check-ins, and aggregated Nigerian news feeds.",
    },
    paths: {
      "/api/polling-units": {
        get: {
          summary: "Search 176,846 INEC polling units or fetch state/LGA/ward metadata",
          parameters: [
            { name: "mode", in: "query", schema: { type: "string", enum: ["meta"] } },
            { name: "state", in: "query", schema: { type: "string" } },
            { name: "lga", in: "query", schema: { type: "string" } },
            { name: "ward", in: "query", schema: { type: "string" } },
            { name: "q", in: "query", schema: { type: "string" } },
            { name: "page", in: "query", schema: { type: "integer" } },
            { name: "limit", in: "query", schema: { type: "integer" } },
          ],
          responses: {
            "200": { description: "Matching polling units or geo metadata" },
          },
        },
      },
      "/api/unit-pulse": {
        get: {
          summary: "Get live election-day unit status check-ins",
          parameters: [
            { name: "code", in: "query", schema: { type: "string" } },
          ],
          responses: {
            "200": { description: "Aggregated pulse summary and recent reports" },
          },
        },
        post: {
          summary: "Submit a 10-second polling unit status check-in",
          responses: {
            "201": { description: "Check-in recorded" },
            "400": { description: "Validation error" },
          },
        },
      },
      "/api/news": {
        get: {
          summary: "Get cached Nigerian news wire from Premium Times, Channels TV, Punch, and Vanguard",
          parameters: [
            { name: "civic", in: "query", schema: { type: "boolean" } },
          ],
          responses: {
            "200": { description: "Sorted RSS news items" },
          },
        },
      },
    },
  };

  return NextResponse.json(spec);
}
