import { NextResponse } from "next/server";

export interface BroadcastChannel {
  id: string;
  name: string;
  streamType: "hls" | "youtube";
  hlsUrl?: string;
  channelId?: string;
  watchUrl: string;
  liveVideoId: string | null;
  isLive: boolean;
}

const HLS_CHANNELS: BroadcastChannel[] = [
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
];

const YOUTUBE_CHANNELS = [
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
];

const CACHE_TTL_MS = 60 * 1000;
let cached: { channels: BroadcastChannel[]; expiresAt: number } | null = null;

export const dynamic = "force-dynamic";

export async function GET() {
  if (cached && Date.now() < cached.expiresAt) {
    return NextResponse.json({ channels: cached.channels, cached: true });
  }

  const resolvedYoutube: BroadcastChannel[] = await Promise.all(
    YOUTUBE_CHANNELS.map(async (ch) => {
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
            streamType: "youtube" as const,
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
            streamType: "youtube" as const,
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
          streamType: "youtube" as const,
          channelId: ch.channelId,
          watchUrl: ch.watchUrl,
          liveVideoId: isLive && canonicalMatch?.[1] ? canonicalMatch[1] : null,
          isLive,
        };
      } catch {
        return {
          id: ch.id,
          name: ch.name,
          streamType: "youtube" as const,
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

  const combined = [...HLS_CHANNELS, ...resolvedYoutube];

  cached = {
    channels: combined,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  return NextResponse.json({ channels: combined, cached: false });
}
