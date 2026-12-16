"use client";

import { motion } from "framer-motion";
import { COIN } from "./hero-stage";

export function HeroCoinFallback({
  reducedMotion,
  variant = "column",
}: {
  reducedMotion?: boolean;
  variant?: "column" | "fullBleed";
}) {
  const placement =
    variant === "fullBleed"
      ? {
          left: `${COIN.fx * 100}%`,
          top: `${COIN.fy * 100}%`,
          height: `${COIN.r * 200}%`,
        }
      : { left: "50%", top: "50%", height: "60%" };

  return (
    <div className="relative h-full w-full" aria-hidden>
      <motion.div
        className="absolute aspect-[0.82] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          ...placement,
          background:
            "radial-gradient(ellipse 60% 55% at 38% 32%, #f4f6ff 0%, #c3cbe3 30%, #7e88a8 68%, #4a5272 100%)",
          boxShadow:
            "0 0 90px rgba(180, 196, 255, 0.45), inset 0 0 0 6px rgba(235,240,255,0.7), inset -14px -10px 30px rgba(20,28,80,0.45)",
          rotate: "8deg",
        }}
        animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
        transition={reducedMotion ? undefined : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="absolute inset-0 flex items-center justify-center font-display text-[min(9vw,7rem)] font-bold text-[#e6ebf7] [text-shadow:0_2px_0_#7c86a6,0_4px_10px_rgba(0,0,0,0.3)]">
          $
        </span>
      </motion.div>
    </div>
  );
}
