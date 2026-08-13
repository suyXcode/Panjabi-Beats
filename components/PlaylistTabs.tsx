"use client";

import type { Playlist } from "@/lib/types";

export default function PlaylistTabs({
  playlists,
  activeIndex,
  onSelect,
}: {
  playlists: Playlist[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="mb-2.5 flex justify-center gap-1.5 px-1">
      {playlists.map((pl, i) => {
        const active = i === activeIndex;
        return (
          <button
            key={pl.id}
            type="button"
            onClick={() => onSelect(i)}
            className={`glass rounded-full px-3 py-1.5 text-[11.5px] font-medium tracking-wide transition ${
              active ? "text-marigold-300" : "text-white/60 hover:text-white/85"
            }`}
          >
            {pl.name}
          </button>
        );
      })}
    </div>
  );
}
