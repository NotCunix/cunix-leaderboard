import type { Metadata } from "next";
import { Lato } from "next/font/google";

import "./globals.css";

import { siteConfig } from "@/lib/site";

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "CunixReward | Wager Leaderboard",
    template: "%s | CunixReward",
  },
  description:
    "Track referral accounts, first-time deposits, wager volume, GGR, earnings, and leaderboard rankings in one clean personal showcase.",
  openGraph: {
    title: "CunixReward",
    description:
      "A clean wager leaderboard and performance showcase with stats, socials, and live-style rankings.",
    url: siteConfig.url,
    siteName: "CunixReward",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CunixReward",
    description:
      "A clean wager leaderboard and performance showcase with stats, socials, and live-style rankings.",
  },
  applicationName: "CunixReward",
  keywords: [
    "gambling affiliate tracking",
    "wager leaderboard",
    "affiliate analytics dashboard",
    "ftd monitoring",
    "revenue reporting",
  ],
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${lato.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[var(--background)] font-sans text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}
