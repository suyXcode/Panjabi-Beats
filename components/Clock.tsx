"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function splitParts(date: Date) {
  const parts = formatter.formatToParts(date);
  const hour = parts.find((p) => p.type === "hour")?.value ?? "";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "";
  const dayPeriod = parts.find((p) => p.type === "dayPeriod")?.value ?? "";
  return { hour, minute, dayPeriod };
}

export default function Clock() {
  const [time, setTime] = useState<{ hour: string; minute: string; dayPeriod: string } | null>(
    null
  );

  useEffect(() => {
    setTime(splitParts(new Date()));
    const id = window.setInterval(() => setTime(splitParts(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="glass flex items-center gap-1 rounded-full px-3.5 py-2 font-mono-nums text-[13px] text-white/90">
      <span>{time?.hour ?? "--"}</span>
      <span className="animate-blink text-white/60">:</span>
      <span>{time?.minute ?? "--"}</span>
      <span className="ml-1 text-[10px] font-sans font-semibold uppercase tracking-wide text-white/50">
        {time?.dayPeriod ?? ""}
      </span>
    </div>
  );
}
