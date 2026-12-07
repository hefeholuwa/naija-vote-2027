"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface HlsVideoPlayerProps {
  src: string;
  title: string;
}

export function HlsVideoPlayer({ src, title }: HlsVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setErrorMsg("");
    let hls: Hls | null = null;

    // iOS Safari & iOS Chrome play HLS natively via WebKit
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      video.play().catch(() => {
        // Autoplay may be blocked until user taps play
      });
    } else if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {
          // Autoplay may be blocked until user taps play
        });
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          setErrorMsg(
            "Stream temporarily unavailable. Try another channel or switch to a backup stream.",
          );
        }
      });
    } else {
      setErrorMsg("This browser does not support HLS video playback.");
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
      video.removeAttribute("src");
    };
  }, [src]);

  if (errorMsg) {
    return (
      <div className="flex aspect-video w-full items-center justify-center bg-[#060c09] p-6 text-center font-mono text-xs text-amber-300">
        {errorMsg}
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      controls
      playsInline
      autoPlay
      muted
      aria-label={title}
      className="aspect-video w-full bg-black"
    />
  );
}
