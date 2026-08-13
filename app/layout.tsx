import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ਪੰਜਾਬੀ Beats — Old Songs, New Vibes | Punjabi Hits Radio",
  description: "Stream classic and modern Punjabi songs — old golden hits and new vibes, all in one player.",
  keywords: ["Punjabi songs", "Punjabi golden hits", "Punjabi radio", "old Punjabi songs","Pnanjabi Beats"],
  openGraph: {
    title: "...", description: "...", url: "https://panjabibeats.netlify.app/",
    images: ["/og-image.png"], // 1200x630, use your scene art
    siteName: "Panjabi Beats",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "https://panjabibeats.netlify.app/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0a0603",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
