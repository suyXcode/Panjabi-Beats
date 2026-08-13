"use client";

import { useRef } from "react";

export default function SeekBar({
  currentTime,
  duration,
  onSeek,
  disabled = false,
}: {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
  disabled?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progress = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  function ratioFromEvent(e: React.PointerEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || duration <= 0) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    onSeek(ratioFromEvent(e) * duration);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || duration <= 0) return;
    if (e.buttons !== 1) return;
    onSeek(ratioFromEvent(e) * duration);
  }

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={duration || 0}
      aria-valuenow={currentTime}
      className="group relative flex h-6 w-full touch-none items-center"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <div className="relative h-[3px] w-full overflow-visible rounded-full bg-white/15">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-marigold-400 shadow-[0_0_10px_2px_rgba(234,169,63,0.55)]"
          style={{ width: `${progress * 100}%` }}
        />
        <div
          className="absolute top-1/2 size-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-marigold-300 opacity-0 shadow-[0_0_6px_1px_rgba(234,169,63,0.7)] transition-opacity duration-150 group-hover:opacity-100"
          style={{ left: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}
