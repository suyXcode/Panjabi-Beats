export type Track = {
  id: string;
  title: string;
  artist: string;
  film?: string;
  year?: number;
  /** mm:ss — used only as a fallback label before the player reports real duration */
  duration: string;
  /** YouTube video ID — must be a video you have the rights to use, or the
   *  rights holder's own official upload with embedding enabled. */
  videoId: string;
};

export type Playlist = {
  id: string;
  name: string;
  tracks: Track[];
};
