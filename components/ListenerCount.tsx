"use client";

import { useEffect, useState } from "react";

/**
 * A gently drifting "listening now" count for atmosphere — a simulated
 * ambience figure, not a real analytics feed. Wire this up to a real
 * source later if you add one.
 */
export default function ListenerCount() {
  const [count, setCount] = useState(184);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => {
        const drift = Math.round((Math.random() - 0.5) * 6);
        return Math.max(42, Math.min(390, c + drift));
      });
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] text-white/85">
      <span className="relative flex size-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold-400 opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-marigold-400" />
      </span>
      <span className="font-mono-nums">{count}</span>
      <span className="hidden text-white/55 sm:inline">listening now</span>
    </div>
  );
}
