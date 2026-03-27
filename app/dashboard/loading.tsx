export default function DashboardLoading() {
  return (
    <main className="section-padding pt-32">
      <div className="container-shell space-y-8">
        <div className="glass-card h-64 animate-pulse bg-[var(--muted)]" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="glass-card h-40 animate-pulse bg-[var(--muted)]"
            />
          ))}
        </div>
        <div className="glass-card h-[520px] animate-pulse bg-[var(--muted)]" />
      </div>
    </main>
  );
}
