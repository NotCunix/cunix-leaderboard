import { Button } from "@/components/Button";
import { TypewriterTitle } from "@/components/TypewriterTitle";
import { partnerLogos, trustBadges } from "@/lib/data";

function DashboardPreview() {
  return (
    <div className="glass-card relative overflow-hidden p-5 sm:p-6">
      <div className="absolute inset-x-8 top-0 h-36 rounded-full bg-primary/15 blur-3xl" />
      <div className="relative space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[var(--muted-foreground)]">Affiliate snapshot</p>
            <h3 className="mt-1 text-2xl font-black">Real-time command center</h3>
          </div>
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
            Live
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Total Accounts", "1,264"],
            ["Total FTD", "378"],
            ["Wager Volume", "$524,900"],
            ["Net Earnings", "$31,482"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/70 p-4 dark:bg-white/5"
            >
              <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
              <p className="mt-3 text-2xl font-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-[#173128] p-4 text-white">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-white/65">Top leaderboard movers</p>
              <p className="text-lg font-black">This week</p>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
              +14.2%
            </span>
          </div>
          <div className="space-y-3">
            {[
              ["1", "AceStacks", "$96,400"],
              ["2", "HighRollHayes", "$78,150"],
              ["3", "ParlayPilot", "$67,820"],
            ].map(([rank, name, value]) => (
              <div
                key={name}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl bg-white/5 px-4 py-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-black">
                  {rank}
                </span>
                <div>
                  <p className="font-bold">{name}</p>
                  <p className="text-sm text-white/60">FTD rate above target</p>
                </div>
                <span className="text-sm font-black text-[#dfe9c8]">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-primary dark:bg-white/5">
              Personal performance showcase
            </div>

            <div className="space-y-6">
              <TypewriterTitle
                text="Cunix Wager Leaderboard"
                className="max-w-3xl text-5xl font-black tracking-tight text-balance sm:text-6xl lg:text-7xl"
              />
              <p className="max-w-2xl text-lg leading-8 text-[var(--muted-foreground)] sm:text-xl">
                A clean personal website to show leaderboard rankings, wager
                stats, deposits, earnings, and overall performance.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href="/dashboard" className="sm:min-w-52">
                Open Dashboard
              </Button>
              <Button
                href="/#leaderboard-preview"
                variant="secondary"
                className="sm:min-w-52"
              >
                View Leaderboard
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {trustBadges.map((badge) => (
                <div
                  key={badge.title}
                  className="glass-card rounded-2xl px-4 py-4 text-sm"
                >
                  <p className="font-black">{badge.title}</p>
                  <p className="mt-1 text-[var(--muted-foreground)]">{badge.description}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[var(--muted-foreground)]">
                Find me on
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {partnerLogos.map((logo) => (
                  <div
                    key={logo}
                    className="flex min-h-16 items-center justify-center rounded-2xl border border-primary/10 bg-white/65 px-4 text-sm font-black uppercase tracking-[0.24em] text-[var(--muted-foreground)] dark:bg-white/5"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
