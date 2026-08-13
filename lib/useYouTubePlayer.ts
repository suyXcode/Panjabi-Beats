"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Playlist } from "./types";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  });
  return apiPromise;
}

export function useYouTubePlayer(playlists: Playlist[]) {
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const tickRef = useRef<number | null>(null);

  // Refs mirroring the latest state so the YT event handlers (attached once,
  // on mount) never act on stale playlist/track indices.
  const playlistIndexRef = useRef(playlistIndex);
  const trackIndexRef = useRef(trackIndex);
  useEffect(() => {
    playlistIndexRef.current = playlistIndex;
  }, [playlistIndex]);
  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  const currentPlaylist = playlists[playlistIndex];
  const currentTrack = currentPlaylist?.tracks[trackIndex];

  const clearTick = useCallback(() => {
    if (tickRef.current) {
      window.clearInterval(tickRef.current);
      tickRef.current = null;
    }
  }, []);

  const startTick = useCallback(() => {
    clearTick();
    tickRef.current = window.setInterval(() => {
      const p = playerRef.current;
      if (p && typeof p.getCurrentTime === "function") {
        setCurrentTime(p.getCurrentTime() || 0);
      }
    }, 250);
  }, [clearTick]);

  const goToTrack = useCallback(
    (pIdx: number, tIdx: number, autoplay: boolean) => {
      const pl = playlists[pIdx];
      const track = pl?.tracks[tIdx];
      setPlaylistIndex(pIdx);
      setTrackIndex(tIdx);
      setCurrentTime(0);
      setDuration(0);
      playlistIndexRef.current = pIdx;
      trackIndexRef.current = tIdx;
      if (!track || !playerRef.current) return;
      if (!track.videoId) return;
      if (autoplay) {
        playerRef.current.loadVideoById(track.videoId);
      } else {
        playerRef.current.cueVideoById(track.videoId);
      }
    },
    [playlists]
  );

  const advance = useCallback(
    (direction: 1 | -1) => {
      const pIdx = playlistIndexRef.current;
      const pl = playlists[pIdx];
      if (!pl || pl.tracks.length === 0) return;
      const tIdx =
        (trackIndexRef.current + direction + pl.tracks.length) % pl.tracks.length;
      goToTrack(pIdx, tIdx, true);
    },
    [playlists, goToTrack]
  );

  // Kept stable so the mount-time event handlers can always reach the
  // latest advance() without recreating the player.
  const advanceRef = useRef(advance);
  useEffect(() => {
    advanceRef.current = advance;
  }, [advance]);

  const next = useCallback(() => advance(1), [advance]);
  const prev = useCallback(() => advance(-1), [advance]);

  const selectPlaylist = useCallback(
    (pIdx: number) => goToTrack(pIdx, 0, true),
    [goToTrack]
  );
  const selectTrack = useCallback(
    (tIdx: number) => goToTrack(playlistIndexRef.current, tIdx, true),
    [goToTrack]
  );

  const play = useCallback(() => playerRef.current?.playVideo?.(), []);
  const pause = useCallback(() => playerRef.current?.pauseVideo?.(), []);
  const toggle = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const seekTo = useCallback((seconds: number) => {
    playerRef.current?.seekTo?.(seconds, true);
    setCurrentTime(seconds);
  }, []);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled || !mountRef.current || playerRef.current) return;

      const firstPlaylist = playlists.find((p) => p.tracks.length > 0);
      const firstVideoId = firstPlaylist?.tracks[0]?.videoId;

      playerRef.current = new window.YT.Player(mountRef.current, {
        host: "https://www.youtube-nocookie.com",
        width: "480",
        height: "480",
        videoId: firstVideoId || undefined,
        playerVars: {
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: () => setReady(true),
          onStateChange: (event: any) => {
            const State = window.YT.PlayerState;
            if (event.data === State.PLAYING) {
              setIsPlaying(true);
              setDuration(playerRef.current.getDuration() || 0);
              startTick();
            } else if (event.data === State.PAUSED) {
              setIsPlaying(false);
              clearTick();
            } else if (event.data === State.ENDED) {
              setIsPlaying(false);
              clearTick();
              advanceRef.current(1);
            }
          },
          onError: (event: any) => {
            const pl = playlists[playlistIndexRef.current];
            const track = pl?.tracks[trackIndexRef.current];
            if (typeof window !== "undefined" && typeof (window as any).va === "function") {
              (window as any).va("event", {
                name: "youtube_playback_error",
                code: event.data,
                videoId: track?.videoId ?? "unknown",
              });
            }
            advanceRef.current(1);
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
    // Intentionally empty — the player is created once; live state is read
    // through the refs above so the handlers never go stale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => clearTick(), [clearTick]);

  return {
    mountRef,
    playlistIndex,
    trackIndex,
    currentPlaylist,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    ready,
    play,
    pause,
    toggle,
    next,
    prev,
    seekTo,
    selectPlaylist,
    selectTrack,
  };
}
