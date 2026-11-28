"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

type Props = { items: readonly string[]; intervalMs?: number };

export function TickerChips({ items, intervalMs = 2200 }: Props) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [items.length, intervalMs, reduced, paused]);

  const current = items[idx] ?? items[0] ?? "";

  return (
    <span
      className="mono relative inline-flex min-w-[9ch] items-center text-[13px] uppercase tracking-[0.22em] text-[color:var(--color-signal)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        aria-hidden
        className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--color-signal)]"
      />
      <span className="sr-only">Currently working across: {items.join(", ")}.</span>
      <span aria-hidden className="relative inline-flex">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap"
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
