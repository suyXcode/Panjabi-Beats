"use client";

import type { RefObject } from "react";

export default function VinylArtwork({
  mountRef,
  isPlaying,
}: {
  mountRef: RefObject<HTMLDivElement | null>;
  isPlaying: boolean;
}) {
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-white/15"
      style={{
        animation: "vinyl-spin 8s linear infinite",
        animationPlayState: isPlaying ? "running" : "paused",
      }}
    >
      <div className="yt-fill" ref={mountRef} />
      {/* spindle */}
      <div className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
    </div>
  );
}
