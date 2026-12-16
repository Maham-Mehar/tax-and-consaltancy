"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroGlassDecor() {
  const reduced = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute right-[4%] top-[18%] h-[58%] w-[22%] rounded-sm border border-sky-200/20 bg-gradient-to-br from-sky-400/20 via-blue-500/10 to-transparent shadow-[0_0_80px_-20px_rgba(56,189,248,0.5)] backdrop-blur-[2px]"
        style={{ clipPath: "polygon(18% 0, 100% 0, 82% 100%, 0 100%)" }}
        animate={reduced ? undefined : { opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[14%] top-[28%] h-[48%] w-[16%] rounded-sm border border-white/10 bg-gradient-to-b from-cyan-300/15 to-blue-600/5 backdrop-blur-[1px]"
        style={{ clipPath: "polygon(12% 0, 100% 0, 88% 100%, 0 100%)" }}
        animate={reduced ? undefined : { opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
    </div>
  );
}