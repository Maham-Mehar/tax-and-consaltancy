"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroComplianceVisual() {
  const reduced = useReducedMotion();

  return (
    <div
      className="relative flex h-full min-h-[160px] items-center justify-center"
      aria-hidden
    >
      <ol className="relative flex w-full max-w-[200px] flex-col gap-7">
        <motion.span
          className="absolute left-[7px] top-2 w-px bg-gradient-to-b from-ax-accent via-ax-accent-soft/50 to-transparent"
          initial={{ height: reduced ? "100%" : 0 }}
          animate={{ height: "90%" }}
          transition={{ duration: reduced ? 0 : 1.2, ease: "easeOut", delay: 0.4 }}
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.li
            key={i}
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ delay: 0.45 + i * 0.1, duration: 0.4 }}
          >
            <span
              className={`block h-4 w-4 rounded-full border-2 ${
                i === 0 ? "border-ax-accent bg-ax-accent/20" : "border-ax-border bg-ax-surface"
              }`}
            />
          </motion.li>
        ))}
      </ol>
    </div>
  );
}