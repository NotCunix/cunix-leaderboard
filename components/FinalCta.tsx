import { Button } from "@/components/Button";

export function FinalCta() {
  return (
    <section id="final-cta" className="section-padding pt-10">
      <div className="container-shell">
        <div className="glass-card overflow-hidden p-8 text-center sm:p-10 lg:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Leaderboard Access
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
            Explore My Wager Leaderboard
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--muted-foreground)]">
            Browse referral stats, wager volume, FTD, GGR, and earnings in a clean
            dashboard built to show CunixReward performance clearly.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/dashboard" className="sm:min-w-56">
              Open Dashboard
            </Button>
            <Button href="/#leaderboard-preview" variant="secondary" className="sm:min-w-56">
              View Leaderboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
