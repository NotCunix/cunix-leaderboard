"use client";

import { useEffect, useState } from "react";

type HighlightItem = {
  label: string;
  prefix?: string;
  suffix?: string;
  value: number;
  decimals?: number;
  note: string;
};

type AnimatedHighlightCardsProps = {
  items: HighlightItem[];
};

function formatAnimatedValue(item: HighlightItem, value: number) {
  const formatted =
    item.decimals && item.decimals > 0
      ? value.toFixed(item.decimals)
      : Math.round(value).toString();

  return `${item.prefix ?? ""}${formatted}${item.suffix ?? ""}`;
}

export function AnimatedHighlightCards({
  items,
}: AnimatedHighlightCardsProps) {
  const [values, setValues] = useState<number[]>(items.map(() => 0));

  useEffect(() => {
    let frameId = 0;
    const duration = 1200;
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValues(items.map((item) => item.value * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(frameId);
  }, [items]);

  return (
    <div className="grid gap-3 sm:grid-cols-3 lg:max-w-xl">
      {items.map((item, index) => (
        <div
          key={item.label}
          className="group relative overflow-hidden rounded-[1.7rem] border border-primary/10 bg-gradient-to-br from-white/85 to-[var(--muted)]/55 p-4 shadow-[0_14px_36px_rgba(40,90,72,0.08)] transition hover:-translate-y-1 dark:from-white/8 dark:to-white/4"
        >
          <div className="absolute inset-x-6 top-0 h-20 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/15" />
          <div className="relative">
            <p className="text-sm text-[var(--muted-foreground)]">{item.label}</p>
            <p className="mt-3 text-4xl font-black tracking-tight text-primary">
              {formatAnimatedValue(item, values[index] ?? 0)}
            </p>
            <p className="mt-3 text-base font-black">{item.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
