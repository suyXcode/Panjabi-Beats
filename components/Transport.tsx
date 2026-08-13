"use client";

function PrevIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
      <path d="M7 6a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0V7a1 1 0 0 1 1-1Zm11.6.2a1 1 0 0 1 .4.8v10a1 1 0 0 1-1.6.8l-7-5a1 1 0 0 1 0-1.6l7-5a1 1 0 0 1 1.2 0Z" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
      <path d="M17 6a1 1 0 0 0-1 1v10a1 1 0 1 0 2 0V7a1 1 0 0 0-1-1ZM5.4 6.2A1 1 0 0 0 5 7v10a1 1 0 0 0 1.6.8l7-5a1 1 0 0 0 0-1.6l-7-5a1 1 0 0 0-1.2 0Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
      <path d="M8 5.5a1 1 0 0 1 1.53-.85l9 6.5a1 1 0 0 1 0 1.7l-9 6.5A1 1 0 0 1 8 18.5v-13Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
      <path d="M8 5a1 1 0 0 0-1 1v12a1 1 0 1 0 2 0V6a1 1 0 0 0-1-1Zm8 0a1 1 0 0 0-1 1v12a1 1 0 1 0 2 0V6a1 1 0 0 0-1-1Z" />
    </svg>
  );
}

export default function Transport({
  isPlaying,
  onToggle,
  onNext,
  onPrev,
  disabled = false,
  variant = "desktop",
}: {
  isPlaying: boolean;
  onToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
  disabled?: boolean;
  variant?: "desktop" | "mobile";
}) {
  const isMobile = variant === "mobile";
  const gap = isMobile ? "gap-5" : "gap-1";
  const sideBtn = isMobile
    ? "flex size-11 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 active:scale-95 disabled:opacity-30"
    : "flex size-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 active:scale-95 disabled:opacity-30";
  const sideIcon = isMobile ? "size-5" : "size-4";

  return (
    <div className={`flex items-center ${gap}`}>
      <button type="button" aria-label="Previous track" onClick={onPrev} disabled={disabled} className={sideBtn}>
        <span className={sideIcon}>
          <PrevIcon />
        </span>
      </button>

      {isMobile ? (
        <button
          type="button"
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={onToggle}
          disabled={disabled}
          className="flex size-[52px] items-center justify-center rounded-full bg-gradient-to-b from-marigold-300 to-marigold-500 text-ink-950 shadow-[0_8px_22px_-4px_rgba(220,145,40,0.65)] ring-1 ring-white/25 transition active:scale-95 disabled:opacity-40"
        >
          <span className="size-6 pl-0.5">{isPlaying ? <PauseIcon /> : <PlayIcon />}</span>
        </button>
      ) : (
        <button
          type="button"
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={onToggle}
          disabled={disabled}
          className="flex size-10 items-center justify-center rounded-full bg-gradient-to-b from-marigold-300 to-marigold-500 text-ink-950 shadow-[0_6px_16px_-3px_rgba(220,145,40,0.65)] ring-1 ring-white/25 transition active:scale-95 disabled:opacity-40"
        >
          <span className="size-4 pl-0.5">{isPlaying ? <PauseIcon /> : <PlayIcon />}</span>
        </button>
      )}

      <button type="button" aria-label="Next track" onClick={onNext} disabled={disabled} className={sideBtn}>
        <span className={sideIcon}>
          <NextIcon />
        </span>
      </button>
    </div>
  );
}
