"use client";

import { useState } from "react";

// TODO: replace with your real profile URLs.
const LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/suyas_18/",
    icon: (
      <path d="M12 8.2A3.8 3.8 0 1 0 12 15.8 3.8 3.8 0 1 0 12 8.2ZM12 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm4.9-6.4a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8ZM17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4Zm2 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10Z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://music.youtube.com/playlist?list=PLelDP4PHOWJg",
    icon: (
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.2V8.8L15.6 12 10 15.2Z" />
    ),
  },
];

export default function SocialLinks() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareData = {
      title: "ਪੰਜਾਬੀ ਆਵਾਜ਼ਾਂ",
      text: "Old songs, new vibes — come listen.",
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // user cancelled or share failed — fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — silently no-op
    }
  }

  return (
    <div className="glass flex items-center gap-1 rounded-full p-1.5">
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          className="flex size-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
            {link.icon}
          </svg>
        </a>
      ))}
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share"
        className="flex size-8 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
      >
        {copied ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
            <path d="M18 16.1a3 3 0 0 0-2.1.9l-6.2-3.6a3.3 3.3 0 0 0 0-.8l6.1-3.6a3 3 0 1 0-1-1.7l-6.1 3.5a3 3 0 1 0 0 4.4l6.2 3.6a3 3 0 1 0 3.1-2.7Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
