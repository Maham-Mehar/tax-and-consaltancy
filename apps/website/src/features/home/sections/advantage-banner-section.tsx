import Link from "next/link";
import { Reveal } from "@/components/design-system/reveal";
import { ADVANTAGE_COPY, WHY_CHOOSE, WHY_COPY } from "../data/homepage-content";

const BRAND_GRADIENT = "bg-[linear-gradient(135deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)]";

/** Numbered hexagon badge in the logo gradient. */
function HexBadge({ n }: { n: number }) {
  return (
    <span
      className={`flex h-[64px] w-[58px] shrink-0 items-center justify-center ${BRAND_GRADIENT} font-display text-2xl font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,136,252,0.9)] [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]`}
      aria-hidden
    >
      {n}
    </span>
  );
}

function Point({ n, item }: { n: number; item: (typeof WHY_CHOOSE)[number] }) {
  return (
    <li className="flex items-center gap-5">
      <HexBadge n={n} />
      <div>
        <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-white/70">{item.description}</p>
      </div>
    </li>
  );
}

/** Faint hexagon network behind the banner. */
function HexNetwork() {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id="adv-hex" width="96" height="166" patternUnits="userSpaceOnUse" patternTransform="scale(1.1)">
          <path
            d="M48 0 L96 27.7 V83 L48 110.7 L0 83 V27.7 Z M48 110.7 V166"
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1.5"
          />
          <circle cx="48" cy="0" r="2.5" fill="rgba(140,200,255,0.25)" />
          <circle cx="96" cy="83" r="2.5" fill="rgba(140,200,255,0.25)" />
        </pattern>
        <radialGradient id="adv-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0088fc" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0088fc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#adv-hex)" />
      <ellipse cx="50%" cy="50%" rx="32%" ry="60%" fill="url(#adv-glow)" />
    </svg>
  );
}

export function AdvantageBannerSection() {
  const left = WHY_CHOOSE.slice(0, 3);
  const right = WHY_CHOOSE.slice(3);

  return (
    <section className="relative bg-ax-surface pb-16 lg:pb-24" aria-labelledby="advantage-heading">
      {/* navy band */}
      <div className="relative overflow-hidden bg-[linear-gradient(120deg,#070a3f_0%,#0b0d56_45%,#101a7a_100%)] pb-40 pt-20 lg:pb-48 lg:pt-24">
        <HexNetwork />
        <div className="ax-container relative grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,0.8fr)_1fr] lg:gap-10">
          <Reveal>
            <ul className="space-y-10">
              {left.map((item, i) => (
                <Point key={item.title} n={i + 1} item={item} />
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="order-first text-center lg:order-none">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5fd4ff]">
              {ADVANTAGE_COPY.eyebrow}
            </p>
            <h2
              id="advantage-heading"
              className="mt-4 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white [text-shadow:0_6px_30px_rgba(0,136,252,0.5)] md:text-5xl"
            >
              {WHY_COPY.eyebrow}
            </h2>
            <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-white/75">{WHY_COPY.intro}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="space-y-10">
              {right.map((item, i) => (
                <Point key={item.title} n={i + 4} item={item} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* white card overlapping the band */}
      <div className="ax-container relative -mt-28 lg:-mt-32">
        <Reveal>
          <div className="rounded-2xl bg-ax-surface px-6 py-10 shadow-[0_24px_60px_-24px_rgba(11,13,86,0.35)] ring-1 ring-ax-border md:px-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_repeat(3,1fr)]">
              <div>
                <h3 className="font-display text-2xl font-semibold leading-snug text-ax-navy">{ADVANTAGE_COPY.h2}</h3>
                <Link
                  href="/#contact"
                  className={`mt-6 inline-flex rounded-lg ${BRAND_GRADIENT} px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(0,136,252,0.6)] transition hover:brightness-110`}
                >
                  {ADVANTAGE_COPY.cta}
                </Link>
              </div>
              {ADVANTAGE_COPY.benefits.map((label) => (
                <div key={label} className="flex flex-col items-center text-center lg:border-l lg:border-ax-border lg:px-4">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-lg ${BRAND_GRADIENT} text-white`}>
                    <svg viewBox="0 0 16 16" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold text-[#0088fc]">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-ax-border pt-6 text-sm leading-relaxed text-ax-text-muted">
              {ADVANTAGE_COPY.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
