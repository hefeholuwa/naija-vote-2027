import { NextRequest, NextResponse } from "next/server";

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  pubDate: string;
  civicMatch: boolean;
  credScore: number;
  confirmedSources: number;
}

const FEEDS = [
  { name: "Premium Times", url: "https://www.premiumtimesng.com/feed", baseCred: 92 },
  { name: "Channels TV", url: "https://www.channelstv.com/feed/", baseCred: 90 },
  { name: "Punch", url: "https://punchng.com/feed/", baseCred: 86 },
  { name: "Vanguard", url: "https://www.vanguardngr.com/feed/", baseCred: 84 },
];

const CIVIC_KEYWORDS =
  /\b(inec|election|elections|voter|voters|pvc|bvas|irev|ballot|governor|senate|assembly|presidential|2027|constituency|polling|tribunal|commissioner)\b/i;

const STOP_WORDS = new Set([
  "about", "after", "again", "against", "among", "because", "before", "being",
  "between", "could", "first", "found", "their", "there", "these", "those",
  "through", "under", "where", "which", "while", "would", "nigeria", "nigerian",
  "says", "over", "with", "from", "into", "that", "this", "will", "have", "been",
]);

const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedPayload: {
  updatedAt: string;
  items: NewsItem[];
  expiresAt: number;
} | null = null;

function decodeXmlEntities(raw: string): string {
  return raw
    .replaceAll("<![CDATA[", "")
    .replaceAll("]]>", "")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#039;", "'")
    .replaceAll("&#8217;", "'")
    .replaceAll("&#8216;", "'")
    .replaceAll("&#8220;", '"')
    .replaceAll("&#8221;", '"')
    .replaceAll("&#8211;", "-")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTokens(title: string): Set<string> {
  const words = title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOP_WORDS.has(w));
  return new Set(words);
}

function parseRssItems(
  xml: string,
  source: string,
  baseCred: number,
): NewsItem[] {
  const items: NewsItem[] = [];
  const itemMatches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);

  for (const match of itemMatches) {
    const block = match[1];
    const titleMatch = block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkMatch = block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const dateMatch = block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i);

    const title = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
    const link = linkMatch ? decodeXmlEntities(linkMatch[1]) : "";
    const pubDate = dateMatch ? decodeXmlEntities(dateMatch[1]) : "";

    if (title && link && link.startsWith("http")) {
      items.push({
        title,
        link,
        source,
        pubDate,
        civicMatch: CIVIC_KEYWORDS.test(title),
        credScore: baseCred,
        confirmedSources: 1,
      });
    }
    if (items.length >= 10) break;
  }

  return items;
}

function enrichCrossSourceConfirmation(items: NewsItem[]): NewsItem[] {
  const tokenSets = items.map((item) => extractTokens(item.title));

  return items.map((item, idx) => {
    const myTokens = tokenSets[idx];
    const matchingSources = new Set<string>([item.source]);

    if (myTokens.size > 0) {
      for (let j = 0; j < items.length; j++) {
        if (j === idx || items[j].source === item.source) continue;
        let overlap = 0;
        for (const tok of myTokens) {
          if (tokenSets[j].has(tok)) overlap++;
        }
        if (overlap >= 2) {
          matchingSources.add(items[j].source);
        }
      }
    }

    const confirmedSources = matchingSources.size;
    const credScore = Math.min(99, item.credScore + (confirmedSources - 1) * 3);
    return {
      ...item,
      confirmedSources,
      credScore,
    };
  });
}

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const civicOnly = searchParams.get("civic") === "true";

  if (cachedPayload && Date.now() < cachedPayload.expiresAt) {
    const items = civicOnly
      ? cachedPayload.items.filter((i) => i.civicMatch)
      : cachedPayload.items;
    return NextResponse.json({
      updatedAt: cachedPayload.updatedAt,
      cached: true,
      total: items.length,
      items,
    });
  }

  const results = await Promise.allSettled(
    FEEDS.map(async (feed) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(feed.url, {
          signal: controller.signal,
          headers: { "User-Agent": "NaijaVote2027/1.0 (+civic-news-wire)" },
        });
        if (!res.ok) return [];
        const xml = await res.text();
        return parseRssItems(xml, feed.name, feed.baseCred);
      } finally {
        clearTimeout(timer);
      }
    }),
  );

  const merged: NewsItem[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") {
      merged.push(...r.value);
    }
  }

  merged.sort((a, b) => {
    const ta = a.pubDate ? Date.parse(a.pubDate) || 0 : 0;
    const tb = b.pubDate ? Date.parse(b.pubDate) || 0 : 0;
    return tb - ta;
  });

  const enriched = enrichCrossSourceConfirmation(merged);
  const nowIso = new Date().toISOString();
  cachedPayload = {
    updatedAt: nowIso,
    items: enriched,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  const items = civicOnly ? enriched.filter((i) => i.civicMatch) : enriched;

  return NextResponse.json({
    updatedAt: nowIso,
    cached: false,
    total: items.length,
    items,
  });
}
