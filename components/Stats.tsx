"use client";

import { socialLinks } from "@/lib/data";

function SocialIcon({ label }: { label: string }) {
  if (label === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.5 3.7-6.5 3.7Z" />
      </svg>
    );
  }

  if (label === "Kick") {
    return <span className="text-lg font-black">K</span>;
  }

  if (label === "Twitter") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.5L6.3 22H3.2l7.3-8.4L.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.8L6.3 3.9H4.4L17.8 20Z" />
      </svg>
    );
  }

  if (label === "Telegram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M21.9 4.6c.3-1.4-1-2.5-2.2-1.9L2.9 9.5c-1.5.6-1.4 2.8.2 3.3l3.5 1 1.3 4.2c.4 1.4 2.2 1.8 3.2.8l1.9-2 3.7 2.8c1.1.8 2.7.2 3-1.2l2.2-13.8ZM8.3 13.4l10-6.2-8.1 7.8-.3 3.1-1.6-4.7Z" />
      </svg>
    );
  }

  if (label === "Discord") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M19.5 5.6A16.8 16.8 0 0 0 15.7 4l-.2.4a11 11 0 0 1 3.2 1.6 12.2 12.2 0 0 0-3.8-1.2 18.3 18.3 0 0 0-5.8 0A12.2 12.2 0 0 0 5.3 6a11 11 0 0 1 3.2-1.6L8.3 4a16.8 16.8 0 0 0-3.8 1.6C2.1 9.1 1.4 12.4 1.7 15.6A16.5 16.5 0 0 0 6.3 18l1.1-1.8c-.6-.2-1.1-.5-1.6-.9l.4-.3c3 1.4 6.3 1.4 9.3 0l.4.3c-.5.4-1 .7-1.6.9l1.1 1.8a16.5 16.5 0 0 0 4.6-2.4c.4-3.7-.7-7-3-10Zm-9.3 8.2c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.7.8 1.6 1.8c0 1-.7 1.8-1.6 1.8Zm5.9 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.7.8 1.6 1.8c0 1-.7 1.8-1.6 1.8Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.2.3L12 11l6.8-5.2H5.2ZM19 7l-7 5.4L5 7v11h14V7Z" />
    </svg>
  );
}

export function Stats() {
  return (
    <section id="proof" className="section-padding">
      <div className="container-shell">
        <div className="glass-card overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
                My Socials
              </p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Connect with CunixReward
              </h2>
              <p className="text-base leading-8 text-[var(--muted-foreground)]">
                Find all of my main platforms in one place. You can use these
                links to watch content, follow updates, message me, or contact me
                directly by email.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className={`group rounded-[1.8rem] border border-white/10 bg-gradient-to-br ${social.accent} bg-white/70 p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(40,90,72,0.12)] dark:bg-white/5`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                      <SocialIcon label={social.label} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-black">{social.label}</h3>
                      <p
                        className={`text-sm text-[var(--muted-foreground)] ${
                          social.label === "Gmail" ? "break-all" : ""
                        }`}
                      >
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                      {social.cta}
                    </p>
                    <span className="text-lg font-black text-primary transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
