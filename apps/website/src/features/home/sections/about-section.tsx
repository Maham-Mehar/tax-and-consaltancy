import Image from "next/image";
import { ABOUT_COPY } from "../data/homepage-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

const RING_VIEWBOX = { min: -7, size: 114 };

/** Same stops as PrimaryButton: 90deg cyan → royal → deep blue */
const ABOUT_OUTER_RING_GRADIENT_ID = "about-outer-ring-gradient";

const ABOUT_RING = {
  inner: { stroke: "#D9F0FA", opacity: 0.6 },
  annulus: "#D9F0FAB3",
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-white py-12 md:py-16 "
      aria-labelledby="about-heading"
    >
      <div
        className="pointer-events-none absolute -right-20 top-16 h-56 w-56 rounded-full bg-[#87CEEB]/25 blur-3xl sm:h-64 sm:w-64 md:top-20 lg:right-[6%] lg:top-24 lg:h-80 lg:w-80"
        aria-hidden
      />
      <div className={`${PAGE_GUTTER} relative`}>
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-10">
            <div className="lg:col-span-7">
              <AboutCoverCopy />
            </div>
            <div className="flex w-full min-w-0 items-center justify-center lg:col-span-5 lg:justify-end">
              <AboutSectionImage />
            </div>
        </div>
      </div>
    </section>
  );
}

function AboutFeatureCheck() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden>
      <path
        d="M2.5 6l2.5 2.5 4.5-5"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AboutCoverCopy() {
  return (
    <div className="max-w-xl lg:max-w-2xl">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0088fc] sm:text-[0.8125rem]">
        {ABOUT_COPY.eyebrow}
      </p>
      <h2
        id="about-heading"
        className="mt-3 font-display text-[1.75rem] font-bold leading-[1.12] tracking-tight text-ax-navy sm:text-[2rem] lg:mt-4 lg:text-[2.35rem] xl:text-[2.55rem]"
      >
        <span className="block">{ABOUT_COPY.titleLead}</span>
        <span className="block">{ABOUT_COPY.titleAccent}</span>
      </h2>

      <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#5a6d85] sm:mt-6 sm:text-[0.9375rem]">
        {ABOUT_COPY.summary}
      </p>

      <ul className="mt-8 grid gap-6 sm:mt-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7">
        {ABOUT_COPY.features.map((item) => (
          <li key={item.title} className="flex gap-3.5">
            <span
              className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0088fc]/12 text-[#0088fc]"
              aria-hidden
            >
              <AboutFeatureCheck />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-[0.9375rem] font-bold leading-snug text-ax-navy sm:text-base">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a6d85] sm:text-[0.8125rem]">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AboutSectionImage() {
  const photoDiameter = 80;
  const photoR = photoDiameter / 2;
  const bandWidth = 6;
  const hub = { cx: 50, cy: 50 };
  const innerArcR = photoR + bandWidth / 2;
  const outerArcR = photoR + bandWidth + bandWidth / 2;
  const gapDeg = 52;
  /** Gap centered on left (9 o’clock) / right (3 o’clock). */
  const outerBand = cBandStyle(outerArcR, 180, gapDeg);
  const innerBand = cBandStyle(innerArcR, 0, gapDeg);
  const viewBox = `${RING_VIEWBOX.min} ${RING_VIEWBOX.min} ${RING_VIEWBOX.size} ${RING_VIEWBOX.size}`;
  const photoFrameStyle = {
    width: `calc(${photoDiameter}% + 3px)`,
    height: `calc(${photoDiameter}% + 3px)`,
    left: `${hub.cx}%`,
    top: `${hub.cy}%`,
    transform: "translate(-50%, -50%)",
  } as const;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[min(100%,480px)] lg:mx-0 lg:ml-auto lg:max-w-[520px]">
      <svg
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
        viewBox={viewBox}
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient
            id={ABOUT_OUTER_RING_GRADIENT_ID}
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
          >
            <stop offset="0%" stopColor="#01c2fd" />
            <stop offset="50%" stopColor="#0088fc" />
            <stop offset="100%" stopColor="#0136e9" />
          </linearGradient>
        </defs>
        <circle
          cx={hub.cx}
          cy={hub.cy}
          r={outerArcR}
          stroke={`url(#${ABOUT_OUTER_RING_GRADIENT_ID})`}
          strokeWidth={bandWidth}
          strokeLinecap="butt"
          {...outerBand}
        />
      </svg>

      <svg
        className="pointer-events-none absolute inset-0 z-[0.5] h-full w-full overflow-visible"
        viewBox={viewBox}
        aria-hidden
      >
        <path
          d={annulusPath(hub.cx, hub.cy, photoR + bandWidth, photoR)}
          fill={ABOUT_RING.annulus}
          fillRule="evenodd"
        />
      </svg>

      <div
        className="absolute z-[1] overflow-hidden rounded-full shadow-[0_20px_50px_-28px_rgba(16,43,70,0.28)]"
        style={photoFrameStyle}
      >
        <Image
          src="/images/accutax-about-consultation.jpg"
          alt="Consultant reviewing financial documents with a client"
          fill
          className="rounded-full object-cover object-center"
          sizes="(max-width: 640px) 90vw, (max-width: 1280px) 42vw, 440px"
          priority={false}
        />
      </div>

      <svg
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
        viewBox={viewBox}
        fill="none"
        aria-hidden
      >
        <circle
          cx={hub.cx}
          cy={hub.cy}
          r={innerArcR}
          stroke={ABOUT_RING.inner.stroke}
          strokeOpacity={ABOUT_RING.inner.opacity}
          strokeWidth={bandWidth}
          strokeLinecap="butt"
          {...innerBand}
        />
      </svg>
    </div>
  );
}

/** gapCenterDeg: 0 = right (3 o’clock), 180 = left (9 o’clock), clockwise. */
function cBandStyle(r: number, gapCenterDeg: number, gapDeg: number) {
  const circumference = 2 * Math.PI * r;
  const gap = (gapDeg / 360) * circumference;
  const visible = circumference - gap;
  const gapStartAngle = ((gapCenterDeg - gapDeg / 2) % 360 + 360) % 360;
  const gapStartLen = (gapStartAngle / 360) * circumference;
  let strokeDashoffset = visible - gapStartLen;
  if (strokeDashoffset < 0) strokeDashoffset += circumference;
  return {
    strokeDasharray: `${visible} ${gap}`,
    strokeDashoffset,
  };
}

function annulusPath(cx: number, cy: number, outerR: number, innerR: number) {
  return [
    `M ${cx} ${cy - outerR}`,
    `A ${outerR} ${outerR} 0 1 1 ${cx} ${cy + outerR}`,
    `A ${outerR} ${outerR} 0 1 1 ${cx} ${cy - outerR}`,
    `M ${cx} ${cy - innerR}`,
    `A ${innerR} ${innerR} 0 1 0 ${cx} ${cy + innerR}`,
    `A ${innerR} ${innerR} 0 1 0 ${cx} ${cy - innerR}`,
  ].join(" ");
}