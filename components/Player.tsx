"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { useYouTubePlayer } from "@/lib/useYouTubePlayer";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { formatTime } from "@/lib/format";
import type { Playlist } from "@/lib/types";
import VinylArtwork from "./VinylArtwork";
import SeekBar from "./SeekBar";
import Transport from "./Transport";
import PlaylistTabs from "./PlaylistTabs";

export default function Player({ playlists }: { playlists: Playlist[] }) {
  const engine = useYouTubePlayer(playlists);
  const isDesktop = useMediaQuery("(min-width: 640px)");

  const [desktopSlot, setDesktopSlot] = useState<HTMLDivElement | null>(null);
  const [mobileSlot, setMobileSlot] = useState<HTMLDivElement | null>(null);
  const activeSlot = isDesktop === null ? null : isDesktop ? desktopSlot : mobileSlot;

  const track = engine.currentTrack;
  const hasTrack = Boolean(track);
  const title = track?.title ?? "No track loaded";
  const artist = track ? [track.artist, track.film].filter(Boolean).join(" · ") : "Add a song to lib/tracks.ts";

  return (
    <div className="w-full">
      <PlaylistTabs
        playlists={playlists}
        activeIndex={engine.playlistIndex}
        onSelect={engine.selectPlaylist}
      />

      {/* DESKTOP — one horizontal pill */}
      <div className="glass hidden items-center gap-4 rounded-full p-3 pr-5 sm:flex">
        <div className="relative size-20 shrink-0" ref={setDesktopSlot} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-white">{title}</p>
          <p className="truncate text-[12.5px] text-white/70">{artist}</p>
          <div className="mt-1">
            <SeekBar
              currentTime={engine.currentTime}
              duration={engine.duration}
              onSeek={engine.seekTo}
              disabled={!hasTrack}
            />
          </div>
          <div className="-mt-0.5 flex justify-between font-mono-nums text-[10.5px] text-white/60">
            <span>{formatTime(engine.currentTime)}</span>
            <span>{formatTime(engine.duration)}</span>
          </div>
        </div>
        <Transport
          variant="desktop"
          isPlaying={engine.isPlaying}
          onToggle={engine.toggle}
          onNext={engine.next}
          onPrev={engine.prev}
          disabled={!hasTrack}
        />
      </div>

      {/* MOBILE — stacked card */}
      <div className="glass rounded-[26px] p-4 sm:hidden">
        <div className="flex items-center gap-3">
          <div className="relative size-16 shrink-0" ref={setMobileSlot} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold text-white">{title}</p>
            <p className="truncate text-[12.5px] text-white/70">{artist}</p>
          </div>
        </div>

        <div className="mt-3">
          <SeekBar
            currentTime={engine.currentTime}
            duration={engine.duration}
            onSeek={engine.seekTo}
            disabled={!hasTrack}
          />
        </div>

        <div className="relative mt-1 flex h-11 items-center">
          <span className="font-mono-nums text-[10.5px] text-white/60">
            {formatTime(engine.currentTime)} / {formatTime(engine.duration)}
          </span>
          <div className="absolute inset-x-0 flex justify-center">
            <Transport
              variant="mobile"
              isPlaying={engine.isPlaying}
              onToggle={engine.toggle}
              onNext={engine.next}
              onPrev={engine.prev}
              disabled={!hasTrack}
            />
          </div>
        </div>
      </div>

      {activeSlot && createPortal(<VinylArtwork mountRef={engine.mountRef} isPlaying={engine.isPlaying} />, activeSlot)}
    </div>
  );
}
