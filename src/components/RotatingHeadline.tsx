"use client";

import { useEffect, useState } from "react";

const headlines = ["You Dey Hungry?", "Wetin You Go Chop?", "Tap Am. Get Am.", "Order Am. Chop Beta."];

export function RotatingHeadline({ interval = 3000 }: { interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % headlines.length), interval);
    return () => clearInterval(id);
  }, [interval]);

  return (
    <h1 className="type-display flex min-h-[2.04em] items-center justify-center text-center sm:min-h-[1.02em]">
      <span className="sr-only">{headlines[0]}</span>
      <span key={i} aria-hidden="true" className="animate-headline-in block">
        {headlines[i]}
      </span>
    </h1>
  );
}
