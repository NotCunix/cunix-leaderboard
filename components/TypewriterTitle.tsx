"use client";

import { useEffect, useState } from "react";

type TypewriterTitleProps = {
  text: string;
  className?: string;
};

export function TypewriterTitle({
  text,
  className = "",
}: TypewriterTitleProps) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeoutId = 0;

    const tick = () => {
      if (!isDeleting) {
        index += 1;
        setVisibleText(text.slice(0, index));

        if (index === text.length) {
          timeoutId = window.setTimeout(() => {
            isDeleting = true;
            tick();
          }, 1400);
          return;
        }

        timeoutId = window.setTimeout(tick, 70);
        return;
      }

      index -= 1;
      setVisibleText(text.slice(0, Math.max(index, 0)));

      if (index <= 0) {
        isDeleting = false;
        timeoutId = window.setTimeout(tick, 320);
        return;
      }

      timeoutId = window.setTimeout(tick, 35);
    };

    timeoutId = window.setTimeout(tick, 180);

    return () => window.clearTimeout(timeoutId);
  }, [text]);

  return (
    <h1 className={className}>
      {visibleText}
      <span className="ml-1 inline-block animate-pulse text-primary">|</span>
    </h1>
  );
}
