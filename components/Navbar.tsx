import Link from "next/link";

import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/#features", label: "Rewards" },
  { href: "/#proof", label: "My Socials" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-shell pt-4">
        <div className="glass-card flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <BrandLogo compact />
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-primary">
                CunixReward
              </p>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-[var(--muted-foreground)] transition hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button href="/dashboard" variant="secondary" className="hidden sm:inline-flex">
              Open Dashboard
            </Button>
            <Button href="/#leaderboard-preview">View Leaderboard</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
