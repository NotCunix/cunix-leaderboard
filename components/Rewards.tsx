import { rewards } from "@/lib/data";

export function Rewards() {
  return (
    <section id="features" className="section-padding">
      <div className="container-shell space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Rewards
          </p>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Weekly payouts for the top leaderboard spots
          </h2>
          <p className="text-base leading-8 text-[var(--muted-foreground)]">
            Climb the leaderboard and earn rewards. The highest spots get the
            biggest payouts, and the rest of the top 7 still take home bonus cash.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {rewards.map((reward) => (
            <article
              key={reward.title}
              className="glass-card relative overflow-hidden p-6"
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 min-w-12 items-center justify-center rounded-2xl bg-primary px-3 text-sm font-black text-white">
                    {reward.rank}
                  </span>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    Reward
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-black">{reward.title}</h3>
                <p className="mt-2 text-4xl font-black text-primary">{reward.amount}</p>
                <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)]">
                  {reward.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
