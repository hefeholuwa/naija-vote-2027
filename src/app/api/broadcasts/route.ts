import { NextResponse } from "next/server";

export interface BroadcastChannel {
  id: string;
  name: string;
  channelId: string;
  watchUrl: string;
  liveVideoId: string | null;
  isLive: boolean;
}

const CHANNELS = [
  {
    id: "channels",
    name: "Channels TV",
    channelId: "UCEXGDNclvmg6RW0vipJYsTQ",
    watchUrl: "https://www.youtube.com/channel/UCEXGDNclvmg6RW0vipJYsTQ/live",
    fallbackVideoId: "tjX9NWQLs8Y",
  },
  {
    id: "arise",
    name: "Arise News",
    channelId: "UCyEJX-kSj0kOOCS7Qlq2G7g",
    watchUrl: "https://www.youtube.com/channel/UCyEJX-kSj0kOOCS7Qlq2G7g/live",
    fallbackVideoId: "1tYNoWenZBo",
  },
  {
    id: "tvc",
    name: "TVC News",
    channelId: "UCgp4A6I8LCWrhUzn-5SbKvA",
    watchUrl: "https://www.youtube.com/channel/UCgp4A6I8LCWrhUzn-5SbKvA/live",
    fallbackVideoId: "5qZKM7m1Moc",
  },
  {
    id: "ait",
    name: "AIT Live",
    channelId: "UCBJvTeuSKEpZZV3E5EKEd4g",
    watchUrl: "https://www.youtube.com/channel/UCBJvTeuSKEpZZV3E5EKEd4g/live",
    fallbackVideoId: "WJ7gfilpqtI",
  },
  {
    id: "aljazeera",
    name: "Al Jazeera",
    channelId: "UCNye-wNBqNL5ZzHSJj3l8Bg",
    watchUrl: "https://www.youtube.com/channel/UCNye-wNBqNL5ZzHSJj3l8Bg/live",
    fallbackVideoId: "gCNeDWCI0vo",
  },
  {
    id: "france24",
    name: "France 24",
    channelId: "UCQfwfsi5VrQ8yKZ-UWmAEFg",
    watchUrl: "https://www.youtube.com/channel/UCQfwfsi5VrQ8yKZ-UWmAEFg/live",
    fallbackVideoId: "HvZt-nh9sGg",
  },
];

const CACHE_TTL_MS = 60 * 1000;
let cached: { channels: BroadcastChannel[]; expiresAt: number } | null = null;

export const dynamic = "force-dynamic";

export async function GET() {
  if (cached && Date.now() < cached.expiresAt) {
    return NextResponse.json({ channels: cached.channels, cached: true });
  }

  const resolved = await Promise.all(
    CHANNELS.map(async (ch) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(ch.watchUrl, {
          signal: controller.signal,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
            Cookie: "CONSENT=YES+cb.20210328-17-p0.en+FX+667",
          },
        });
        if (!res.ok) {
          return {
            id: ch.id,
            name: ch.name,
            channelId: ch.channelId,
            watchUrl: ch.watchUrl,
            liveVideoId: ch.fallbackVideoId,
            isLive: true,
          };
        }
        const html = await res.text();
        const isBlockedOrConsent =
          html.includes("consent.youtube.com") ||
          !html.includes("ytInitialPlayerResponse") ||
          html.includes("LOGIN_REQUIRED");

        if (isBlockedOrConsent) {
          return {
            id: ch.id,
            name: ch.name,
            channelId: ch.channelId,
            watchUrl: ch.watchUrl,
            liveVideoId: ch.fallbackVideoId,
            isLive: true,
          };
        }

        const canonicalMatch = html.match(
          /<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})"/,
        );
        const isLive = /"isLive":true/.test(html);

        return {
          id: ch.id,
          name: ch.name,
          channelId: ch.channelId,
          watchUrl: ch.watchUrl,
          liveVideoId: isLive && canonicalMatch?.[1] ? canonicalMatch[1] : null,
          isLive,
        };
      } catch {
        return {
          id: ch.id,
          name: ch.name,
          channelId: ch.channelId,
          watchUrl: ch.watchUrl,
          liveVideoId: ch.fallbackVideoId,
          isLive: true,
        };
      } finally {
        clearTimeout(timer);
      }
    }),
  );

  cached = {
    channels: resolved,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  return NextResponse.json({ channels: resolved, cached: false });
}
