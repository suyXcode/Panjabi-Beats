"use client";

import { useEffect, useState } from "react";

/** Tracks whether `query` currently matches. Returns null until the first
 *  client measurement lands (avoids SSR/hydration mismatches). */
export function useMediaQuery(query: string): boolean | null {
  const [matches, setMatches] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}
