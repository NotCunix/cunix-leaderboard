import { LeaderboardTable } from "@/components/LeaderboardTable";
import { leaderboardEntries } from "@/lib/data";

export function HomeLeaderboard() {
  return (
    <section id="leaderboard-preview" className="section-padding">
      <div className="container-shell space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            My Leaderboard
          </p>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            A live-style leaderboard right on the homepage
          </h2>
          <p className="text-base leading-8 text-[var(--muted-foreground)]">
            This section makes the site feel more like your personal performance
            showcase and gives visitors instant rankings without needing to click away.
          </p>
        </div>

        <div className="glass-card p-4 sm:p-6">
          <LeaderboardTable entries={leaderboardEntries.slice(0, 8)} />
        </div>
      </div>
    </section>
  );
}
