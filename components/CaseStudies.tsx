import { caseStudies } from "@/lib/data";

export function CaseStudies() {
  return (
    <section className="section-padding">
      <div className="container-shell space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
            Case Studies
          </p>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Clear before-and-after wins for partner conversations
          </h2>
          <p className="text-base leading-8 text-[var(--muted-foreground)]">
            Show the impact of transparent tracking with concise proof cards your
            sales or partnership team can reuse anywhere.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article key={study.title} className="glass-card p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-black">{study.title}</h3>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  {study.tag}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                {study.summary}
              </p>
              <div className="mt-6 grid gap-3">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/65 p-4 dark:bg-white/5"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
                      {metric.label}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-[var(--muted-foreground)]">Before</p>
                        <p className="mt-1 text-xl font-black">{metric.before}</p>
                      </div>
                      <div>
                        <p className="text-[var(--muted-foreground)]">After</p>
                        <p className="mt-1 text-xl font-black text-primary">
                          {metric.after}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
