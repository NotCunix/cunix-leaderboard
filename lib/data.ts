export type LeaderboardEntry = {
  id: number;
  username: string;
  wager: number;
  ftd: number;
  deposits: number;
  ggr: number;
  earnings: number;
};

export const trustBadges = [
  {
    title: "Clean reporting",
    description: "Show your numbers in a clean format that is easy to understand.",
  },
  {
    title: "Realtime visibility",
    description: "Track deposits, GGR, wagers, and earnings in one place.",
  },
  {
    title: "Built for rankings",
    description: "Highlight top performers and leaderboard movement with clarity.",
  },
];

export const partnerLogos = ["YouTube", "Kick", "Twitter", "Discord"];

export const socialLinks = [
  {
    label: "YouTube",
    handle: "@NotCunix",
    href: "https://www.youtube.com/@NotCunix",
    accent: "from-red-500/15 to-red-500/5",
    cta: "Watch channel",
  },
  {
    label: "Kick",
    handle: "@CunixGambles",
    href: "https://kick.com/CunixGambles",
    accent: "from-lime-500/15 to-lime-500/5",
    cta: "Open Kick",
  },
  {
    label: "Twitter",
    handle: "@NotCunix",
    href: "https://x.com/NotCunix",
    accent: "from-sky-500/15 to-sky-500/5",
    cta: "View profile",
  },
  {
    label: "Telegram",
    handle: "@notcunix",
    href: "https://t.me/notcunix",
    accent: "from-cyan-500/15 to-cyan-500/5",
    cta: "Join Telegram",
  },
  {
    label: "Discord",
    handle: "discord.gg/cunix",
    href: "https://discord.gg/cunix",
    accent: "from-indigo-500/15 to-violet-500/5",
    cta: "Open Discord",
  },
  {
    label: "Gmail",
    handle: "workwithcunix@gmail.com",
    href: "mailto:workwithcunix@gmail.com",
    accent: "from-amber-500/15 to-orange-500/5",
    cta: "Email me",
  },
];

export const sectionProblems = [
  {
    icon: "01",
    title: "No transparent tracking",
    description:
      "Scattered stats and manual screenshots make it harder to show real results clearly.",
  },
  {
    icon: "02",
    title: "Hard to prove performance",
    description:
      "Without a clean leaderboard and dashboard, strong performance feels less convincing.",
  },
  {
    icon: "03",
    title: "No centralized analytics",
    description:
      "Wager volume, FTD, earnings, and rankings should all live in one place.",
  },
];

export const solutionPillars = [
  {
    title: "Real-time stats dashboard",
    description:
      "Monitor accounts, deposits, wagering activity, and net results from one source of truth.",
    badge: "Live data",
  },
  {
    title: "Clear leaderboard view",
    description:
      "Make rankings, volume, and performance easier to understand at a glance.",
    badge: "Clear UI",
  },
  {
    title: "Performance showcase",
    description:
      "Turn your numbers into a polished public-facing leaderboard experience.",
    badge: "Cunix",
  },
];

export const rewards = [
  {
    rank: "1",
    title: "1st Place",
    amount: "$1000",
    description: "The #1 player on the leaderboard receives the biggest payout.",
  },
  {
    rank: "2",
    title: "2nd Place",
    amount: "$500",
    description: "Second place earns a strong reward for holding a top spot.",
  },
  {
    rank: "3",
    title: "3rd Place",
    amount: "$250",
    description: "Third place still lands a solid reward for staying in the top three.",
  },
  {
    rank: "4-10",
    title: "Top 10 Bonus",
    amount: "$50 Each",
    description: "Every player from 4th to 10th place receives a $50 reward.",
  },
];

export const caseStudies = [
  {
    title: "Referral Funnel Cleanup",
    tag: "FTD lift",
    summary:
      "A cleaner leaderboard and dashboard made performance easier to understand and share.",
    metrics: [
      { label: "FTD rate", before: "14%", after: "22%" },
      { label: "Qualified accounts", before: "188", after: "321" },
    ],
  },
  {
    title: "Volume Visibility Upgrade",
    tag: "Wager growth",
    summary:
      "A public-facing performance view helped rankings and wager growth feel more transparent.",
    metrics: [
      { label: "Monthly wager", before: "$182K", after: "$413K" },
      { label: "Earnings", before: "$11.6K", after: "$24.9K" },
    ],
  },
  {
    title: "Leaderboard Momentum",
    tag: "Rank push",
    summary:
      "A sharper UI helped visitors understand the top movers and weekly progress immediately.",
    metrics: [
      { label: "Top rank visibility", before: "Low", after: "High" },
      { label: "Weekly growth", before: "+6%", after: "+14.2%" },
    ],
  },
];

export const benefits = [
  {
    icon: "01",
    title: "Better visibility",
    description: "Show all key performance numbers clearly in one place.",
  },
  {
    icon: "02",
    title: "Transparent reporting",
    description: "Make rankings, deposits, and earnings easier to understand.",
  },
  {
    icon: "03",
    title: "Scalable structure",
    description: "Keep the UI ready for future API or backend integration.",
  },
];

export const dashboardHighlights = [
  {
    label: "Current rank",
    value: 1,
    prefix: "#",
    note: "AceStacks",
  },
  {
    label: "Best FTD conversion",
    value: 31.4,
    suffix: "%",
    decimals: 1,
    note: "High close rate",
  },
  {
    label: "Weekly growth",
    value: 14.2,
    prefix: "+",
    suffix: "%",
    decimals: 1,
    note: "Momentum building",
  },
];

export const overviewStats = [
  {
    label: "Total Accounts",
    value: "1,264",
    trend: "+18%",
    description: "Active referred accounts across all tracked campaigns this month.",
  },
  {
    label: "Total Wager",
    value: "$524,900",
    trend: "+12%",
    description: "Combined betting volume generated by referred users in the current cycle.",
  },
  {
    label: "Total FTD",
    value: "378",
    trend: "+9%",
    description: "First-time depositors captured through your referral ecosystem.",
  },
  {
    label: "Total Earnings",
    value: "$31,482",
    trend: "+16%",
    description: "Estimated earnings based on the reported GGR performance mix.",
  },
];

export const leaderboardEntries: LeaderboardEntry[] = [
  { id: 1, username: "AceStacks", wager: 96400, ftd: 62, deposits: 184, ggr: 23700, earnings: 5925 },
  { id: 2, username: "HighRollHayes", wager: 78150, ftd: 55, deposits: 161, ggr: 19440, earnings: 4860 },
  { id: 3, username: "ParlayPilot", wager: 67820, ftd: 49, deposits: 142, ggr: 16320, earnings: 4080 },
  { id: 4, username: "CashoutCarter", wager: 61540, ftd: 43, deposits: 129, ggr: 14950, earnings: 3738 },
  { id: 5, username: "SlipstreamSam", wager: 54720, ftd: 39, deposits: 118, ggr: 13110, earnings: 3278 },
  { id: 6, username: "NeonNina", wager: 49680, ftd: 34, deposits: 101, ggr: 11860, earnings: 2965 },
  { id: 7, username: "WagerWave", wager: 46850, ftd: 31, deposits: 97, ggr: 10940, earnings: 2735 },
  { id: 8, username: "OddsOrbit", wager: 43120, ftd: 28, deposits: 88, ggr: 10080, earnings: 2520 },
  { id: 9, username: "BonusBlaze", wager: 38640, ftd: 24, deposits: 79, ggr: 9010, earnings: 2253 },
  { id: 10, username: "RiverRisk", wager: 35210, ftd: 21, deposits: 71, ggr: 8425, earnings: 2106 },
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatInteger(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}
