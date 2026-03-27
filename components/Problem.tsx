import { sectionProblems } from "@/lib/data";

export function Problem() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              The Problem
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              High-value affiliates lose leverage when reporting is fragmented
            </h2>
            <p className="text-base leading-8 text-[var(--muted-foreground)]">
              Partner managers want transparent proof. Spreadsheets, screenshots,
              and delayed exports make it harder to defend your numbers and close
              better deals.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {sectionProblems.map((problem) => (
              <article key={problem.title} className="glass-card p-6">
                <div className="text-3xl">{problem.icon}</div>
                <h3 className="mt-6 text-xl font-black">{problem.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                  {problem.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
