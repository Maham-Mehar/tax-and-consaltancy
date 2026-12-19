import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/design-system/reveal";
import { ADVANTAGE_COPY, WHY_CHOOSE, WHY_COPY } from "../data/homepage-content";
import taxShieldBanner from "../../../../public/images/Tax-Shield-Banner.png";

const BRAND_GRADIENT = "bg-[linear-gradient(135deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)]";

/** Tighter than `.ax-container` so the hex grid breathes closer to the edges. */
const ADVANTAGE_INSET =
  "mx-auto w-full max-w-[79rem] px-4 sm:px-6 lg:px-12";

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
      <div className="relative overflow-hidden bg-[linear-gradient(120deg,#070a3f_0%,#0b0d56_45%,#101a7a_100%)] pb-32 pt-16 lg:pb-40 lg:pt-20">
        <HexNetwork />
        <div className={`${ADVANTAGE_INSET} relative grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,0.8fr)_1fr] lg:gap-8`}>
          <Reveal>
            <ul className="space-y-8">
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
            <ul className="space-y-8">
              {right.map((item, i) => (
                <Point key={item.title} n={i + 4} item={item} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* white CTA card overlapping the band */}
      <div className={`${ADVANTAGE_INSET} relative -mt-24 lg:-mt-24`}>
        <Reveal>
          <div className="relative w-full overflow-hidden rounded-[2rem] bg-white leading-none shadow-[0_28px_80px_-40px_rgba(11,13,86,0.38)] ring-1 ring-ax-border/70 md:rounded-[2.5rem]">
            <Image
              src={taxShieldBanner}
              alt=""
              width={taxShieldBanner.width}
              height={taxShieldBanner.height}
              className="mx-auto block h-auto w-full max-h-[128px] max-w-none object-contain object-center sm:max-h-[182px] lg:max-h-[196px]"
              sizes="100vw"
              priority
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 py-2 sm:gap-3 sm:px-5 lg:flex-row lg:items-center lg:justify-end lg:gap-5 lg:py-0 lg:pl-[26%] lg:pr-6 xl:pl-[28%] xl:pr-8">
              <div className="min-w-0 flex-1 text-center lg:text-left">
                <h3 className="font-display text-[1.05rem] font-semibold leading-tight tracking-tight sm:text-[1.12rem] md:text-[1.18rem] lg:text-[1.28rem] lg:whitespace-nowrap">
                  <span className="text-ax-navy">{ADVANTAGE_COPY.ctaCard.titleLead} </span>
                  <span className="text-[#0088fc]">{ADVANTAGE_COPY.ctaCard.titleAccent}</span>
                </h3>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-snug text-ax-text-muted sm:text-[0.8125rem] lg:mx-0 lg:max-w-lg">
                  {ADVANTAGE_COPY.ctaCard.subline}
                </p>
              </div>

              <div className="flex shrink-0 justify-center lg:justify-end">
                <Link
                  href="/#contact"
                  className={`group inline-flex items-center gap-2.5 rounded-lg ${BRAND_GRADIENT} py-3 pe-5 ps-6 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(0,136,252,0.7)] transition hover:brightness-110 sm:text-[0.9375rem]`}
                >
                  {ADVANTAGE_COPY.ctaCard.cta}
                  <svg
                    viewBox="0 0 16 16"
                    className="h-5 w-5 shrink-0 transition group-hover:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    aria-hidden
                  >
                    <path d="M4.5 11.5l7-7M6 4.5h5.5V10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
