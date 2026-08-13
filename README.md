# ਪੰਜਾਬੀ ਆਵਾਜ਼ਾਂ — Old Songs, New Vibes

A single-page nostalgia radio built with Next.js (App Router) + TypeScript +
Tailwind v4. No audio files — playback is driven live by the YouTube IFrame
Player API, rendered visibly inside the spinning vinyl.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

`npm run build` needs network access to `fonts.googleapis.com` to pull
Fraunces / Manrope / IBM Plex Mono at build time — that's normal for
`next/font/google` and will work on Vercel or your own machine.

## Add songs — one-line change

Open `lib/tracks.ts`. Every playlist is a plain array; add a row:

```ts
{ id: "py-1", title: "Song title", artist: "Artist", film: "Film", year: 1978, duration: "4:12", videoId: "XXXXXXXXXXX" }
```

`videoId` is the 11-character code from `youtube.com/watch?v=THIS_PART`.
**Only use videos you have the rights to** — your own upload, or the
rights holder's own official channel upload with embedding enabled. The file
ships with the three playlists empty; nothing was searched for or added on
your behalf.

## About the playlist link you sent

The link `music.youtube.com/playlist?list=PLelDP4PHOWJg&...` has a
13-character list ID — YouTube playlist IDs are normally 34 characters
(`PL` + 32), so this one looks like it got truncated somewhere along the
way (copy/paste, or a shortened share link). If you paste the full link
from the browser's address bar, or just list out the songs you want, I'll
turn each into a one-line entry for you to review before adding.

## Things to personalize

- **Playlist names** — `lib/tracks.ts`, top of each object.
- **Social links** — `components/SocialLinks.tsx`, the `LINKS` array has
  placeholder `href="#"` for Instagram/YouTube. Share button already works
  (native share sheet, falls back to copy-link).
- **Listener count** — `components/ListenerCount.tsx` is a simulated
  ambient number (gentle random drift), not a real feed. Swap in a real
  source later if you want.
- **Background art** — `public/bg/scene-wide.png` (landscape) and
  `public/bg/scene-tall.png` (portrait) are your two uploaded scenes,
  swapped automatically via `@media (orientation: portrait)`.
- **Icon** — your logo art is wired up as the browser tab icon / iOS home
  screen icon (`app/icon.png`, `app/apple-icon.png`).

## Structure

```
app/
  layout.tsx      fonts, viewport, analytics
  page.tsx         background, top row, player
  globals.css      Tailwind v4 @theme tokens + glass/grain utilities
components/
  Player.tsx        orchestrates the two responsive layouts
  VinylArtwork.tsx   the spinning circle housing the live YT iframe
  SeekBar.tsx        drag-to-seek progress rail
  Transport.tsx      prev / play-pause / next
  Clock.tsx, ListenerCount.tsx, SocialLinks.tsx, PlaylistTabs.tsx, GrainOverlay.tsx
lib/
  useYouTubePlayer.ts  loads the IFrame API, owns all playback state
  useMediaQuery.ts     breakpoint hook used to route the single player
                       instance between the desktop/mobile artwork slot
  tracks.ts            your playlists — see "Add songs" above
  types.ts, format.ts
```

## A build note worth knowing

The desktop pill and mobile card are genuinely separate layouts (per your
spec), but there's only ever **one** YouTube player in the DOM — never two
players for the same track. It's created once in `useYouTubePlayer`, and a
`ReactDOM.createPortal` moves its container into whichever layout is
actually visible at the current breakpoint. That's what keeps this
compliant with YouTube's policy against hidden/backgrounded players: at
any given moment the live iframe is portaled into the slot that's on
screen, never left running inside a `display:none` block.
