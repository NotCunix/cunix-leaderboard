import { benefits } from "@/lib/data";

export function Benefits() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Benefits
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Better reporting creates better partner outcomes
            </h2>
            <p className="text-base leading-8 text-[var(--muted-foreground)]">
              When the data is clean and visible, negotiations move faster and
              optimization decisions become easier to defend.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="glass-card p-6">
                <div className="text-3xl">{benefit.icon}</div>
                <h3 className="mt-6 text-xl font-black">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
