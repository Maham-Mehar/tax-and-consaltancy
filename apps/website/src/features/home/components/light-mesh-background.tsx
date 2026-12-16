"use client";

import { motion, useReducedMotion } from "framer-motion";

export function LightMeshBackground({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="ax-mesh absolute inset-0 opacity-90" />
      <div className="ax-grid-lines absolute inset-0 opacity-30" />
      {!reduced ? (
        <>
          <motion.div
            className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-ax-accent/[0.07] blur-3xl"
            animate={{ x: [0, 24, 0], y: [0, 12, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-16 top-1/4 h-80 w-80 rounded-full bg-ax-accent-soft/[0.08] blur-3xl"
            animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      ) : null}
    </div>
  );
}