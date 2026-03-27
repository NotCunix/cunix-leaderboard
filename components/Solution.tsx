import { solutionPillars } from "@/lib/data";

export function Solution() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="glass-card overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
                The Solution
              </p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                A clean performance showcase built around your numbers
              </h2>
              <p className="max-w-2xl text-base leading-8 text-[var(--muted-foreground)]">
                CunixReward brings your metrics into one polished interface so visitors
                can see volume, quality, and revenue impact at a glance.
              </p>
            </div>

            <div className="space-y-4">
              {solutionPillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-[1.6rem] border border-white/10 bg-white/70 p-5 dark:bg-white/5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-black">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                        {pillar.description}
                      </p>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      {pillar.badge}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
