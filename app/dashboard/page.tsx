import type { Metadata } from "next";

import { AnimatedHighlightCards } from "@/components/AnimatedHighlightCards";
import { Footer } from "@/components/Footer";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { Navbar } from "@/components/Navbar";
import { dashboardHighlights, leaderboardEntries, overviewStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Monitor total accounts, first-time deposits, wager volume, earnings, and live leaderboard rankings.",
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding pt-32">
        <div className="container-shell space-y-8">
          <section className="glass-card overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-4">
                <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.32em] text-primary">
                  Live Leaderboard Overview
                </span>
                <div className="space-y-3">
                  <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                    See Cunix performance at a glance
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
                    View rankings, FTD conversion, wager volume, deposits, GGR,
                    and earnings in one cleaner and more polished dashboard.
                  </p>
                </div>
              </div>

              <AnimatedHighlightCards items={dashboardHighlights} />
            </div>
          </section>

          <section
            aria-labelledby="dashboard-stats"
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
          >
            <h2 id="dashboard-stats" className="sr-only">
              Dashboard stats
            </h2>
            {overviewStats.map((stat) => (
              <article key={stat.label} className="glass-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                    <p className="mt-3 text-3xl font-black">{stat.value}</p>
                  </div>
                  <span className="rounded-2xl bg-primary px-3 py-1 text-xs font-bold text-white">
                    {stat.trend}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-[var(--muted-foreground)]">
                  {stat.description}
                </p>
              </article>
            ))}
          </section>

          <section className="glass-card p-4 sm:p-6">
            <LeaderboardTable entries={leaderboardEntries} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
