import Clock from "@/components/Clock";
import ListenerCount from "@/components/ListenerCount";
import SocialLinks from "@/components/SocialLinks";
import GrainOverlay from "@/components/GrainOverlay";
import Player from "@/components/Player";
import { playlists } from "@/lib/tracks";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      {/* Background */}
      <div className="hero-bg fixed inset-0 -z-20 bg-cover bg-center" />
      <div className="fixed inset-0 -z-20 bg-gradient-to-b from-black/35 via-transparent to-black/80" />

      {/* Grain */}
      <GrainOverlay />

      {/* Top row */}
      <div className="fixed left-[max(1rem,env(safe-area-inset-left))] top-[max(1rem,env(safe-area-inset-top))] z-30">
        <Clock />
      </div>
      <div className="fixed left-1/2 top-[max(1rem,env(safe-area-inset-top))] z-30 -translate-x-1/2">
        <ListenerCount />
      </div>
      <div className="fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-30">
        <SocialLinks />
      </div>

      {/* Spacer so the player sticks to the bottom via justify-between */}
      <div aria-hidden />

      {/* Player */}
      <div className="relative z-30 mb-[max(1.25rem,env(safe-area-inset-bottom))] w-full max-w-xl px-4">
        <Player playlists={playlists} />
      </div>
    </main>
  );
}
