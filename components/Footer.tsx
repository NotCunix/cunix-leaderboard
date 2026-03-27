import Link from "next/link";

import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="pb-8 pt-14">
      <div className="container-shell">
        <div className="glass-card flex flex-col gap-8 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo compact />
              <div>
                <p className="text-sm font-black uppercase tracking-[0.28em] text-primary">
                  CunixReward
                </p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
              Built to showcase wager performance, rankings, and personal socials in
              one clean place.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-[var(--muted-foreground)] sm:items-end">
            <Link href="/dashboard" className="font-bold text-primary">
              Open dashboard
            </Link>
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            <p>(c) 2026 CunixReward. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
