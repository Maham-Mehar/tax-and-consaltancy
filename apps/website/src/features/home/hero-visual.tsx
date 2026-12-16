"use client";

import { motion, useReducedMotion } from "framer-motion";

const float = (delay: number, reduced: boolean) =>
  reduced
    ? {}
    : {
        y: [0, -8, 0],
        transition: {
          duration: 5 + delay,
          repeat: Infinity,
          ease: "easeInOut" as const,
          delay,
        },
      };

export function HeroVisual() {
  const reduced = useReducedMotion() ?? false;

  return (
    <div
      className="relative mx-auto w-full max-w-lg lg:max-w-none lg:justify-self-end"
      aria-hidden
    >
      <div className="pointer-events-none absolute -right-8 -top-6 h-48 w-48 rounded-full bg-[#244B83]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-[#D6AA59]/15 blur-3xl" />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 24 }}
        animate={reduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="relative"
      >
        <motion.div animate={float(0, reduced)} className="relative z-10">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1729]/90 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-sm">
            <motion.div
              className="flex items-center justify-between border-b border-white/10 px-5 py-3"
              aria-hidden
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#D6AA59]" />
                <span className="text-xs font-medium tracking-wide text-white/90">
                  AccuTax Workspace
                </span>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                Live sync
              </span>
            </motion.div>

            <div className="space-y-5 p-5 md:p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737D8D]">
                  Tax year 2025–26
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  FBR return preparation
                </p>
                <motion.div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"
                  aria-hidden
                >
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#244B83] to-[#3d6eb5]"
                    initial={{ width: reduced ? "78%" : "0%" }}
                    animate={{ width: "78%" }}
                    transition={{
                      duration: reduced ? 0 : 1.4,
                      delay: reduced ? 0 : 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </motion.div>
                <p className="mt-2 text-xs text-white/50">78% complete · 2 steps remaining</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "NTN", status: "Registered", ok: true },
                  { label: "AML", status: "Compliant", ok: true },
                  { label: "SECP", status: "In review", ok: false },
                  { label: "FBR file", status: "Scheduled", ok: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/8 bg-white/[0.04] p-3"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#737D8D]">
                      {item.label}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                      {item.ok ? (
                        <span className="text-[#D6AA59]">✓</span>
                      ) : (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D6AA59]" />
                      )}
                      {item.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={float(0.8, reduced)}
          className="absolute -left-4 top-16 z-20 max-w-[200px] rounded-xl border border-white/15 bg-[#F8F7F3] p-4 shadow-xl md:-left-8"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#244B83]">
            Filing complete
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-[#101C35]">
            Return submitted
          </p>
          <p className="mt-2 text-xs text-[#737D8D]">Acknowledgement #ATX-48291</p>
          <motion.div
            className="mt-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#244B83]/10"
            aria-hidden
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8.5L6.5 12L13 4"
                stroke="#244B83"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>

        <motion.div
          animate={float(1.2, reduced)}
          className="absolute -bottom-6 -right-2 z-20 rounded-xl border border-[#D6AA59]/30 bg-[#101C35] px-4 py-3 shadow-2xl md:-right-6"
        >
          <div className="flex items-end gap-2">
            {[40, 58, 72, 88].map((h, i) => (
              <motion.div
                key={i}
                className="w-2 rounded-sm bg-gradient-to-t from-[#244B83] to-[#D6AA59]"
                initial={{ height: reduced ? h * 0.4 : 8 }}
                animate={{ height: h * 0.4 }}
                transition={{
                  duration: reduced ? 0 : 0.8,
                  delay: reduced ? 0 : 0.9 + i * 0.1,
                }}
                aria-hidden
              />
            ))}
          </div>
          <p className="mt-2 text-[10px] font-medium text-white/70">Growth trajectory</p>
        </motion.div>
      </motion.div>
    </div>
  );
}