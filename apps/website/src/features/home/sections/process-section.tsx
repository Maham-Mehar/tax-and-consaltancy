import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/design-system/reveal";
import { PROCESS_COPY, PROCESS_STEPS } from "../data/homepage-content";

const BRAND_GRADIENT = "bg-[linear-gradient(135deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)]";

/** Line icons for the five steps, drawn in white on the blue cards. */
const STEP_ICONS: ReactNode[] = [
  // understand: conversation
  <path key="0" d="M5 7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3v-3h0A2 2 0 0 1 5 14V7.5ZM9 10h6M9 12.8h4" />,
  // agree scope: clipboard with check
  <path key="1" d="M9 4.5h6v2H9zM7.5 5.5H6.8A1.8 1.8 0 0 0 5 7.3v11A1.8 1.8 0 0 0 6.8 20h10.4a1.8 1.8 0 0 0 1.8-1.7v-11a1.8 1.8 0 0 0-1.8-1.8h-.7M9 13l2 2 4-4.5" />,
  // review & prepare: document with magnifier
  <path key="2" d="M13 4H7.5A1.5 1.5 0 0 0 6 5.5v13A1.5 1.5 0 0 0 7.5 20H12M13 4l4 4M13 4v4h4M17 8v3M9 9h2M9 12h3M17 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm1.8-.7L20.5 20" />,
  // confirm & complete: shield with check
  <path key="3" d="M12 4l6.5 2.5v5c0 4-2.8 7-6.5 8.5-3.7-1.5-6.5-4.5-6.5-8.5v-5L12 4Zm-3 8 2.2 2.2L15.5 10" />,
  // plan next: calendar with arrow
  <path key="4" d="M6 6.5h12A1.5 1.5 0 0 1 19.5 8v10a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5ZM8 4.5v4M16 4.5v4M4.5 11h15M9 15.5h5.5m-2-2 2 2-2 2" />,
];

function StepCard({ index, className = "" }: { index: number; className?: string }) {
  const step = PROCESS_STEPS[index];
  // "01 — Understand Your Business" -> number + name
  const [num, name] = step.title.split(" — ");
  return (
    <Reveal delay={index * 0.05} className={className}>
      <article
        className={`relative flex h-full min-h-[300px] flex-col rounded-[32px] ${BRAND_GRADIENT} p-8 text-white shadow-[0_24px_50px_-28px_rgba(1,54,233,0.8)] md:p-10`}
      >
        <div className="flex items-start justify-between">
          <span className="flex h-16 w-16 items-center justify-center rounded-full ring-[3px] ring-white/90">
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {STEP_ICONS[index]}
            </svg>
          </span>
          <span className="font-display text-2xl font-semibold">{num}</span>
        </div>
        <h3 className="mt-auto pt-10 font-display text-2xl font-semibold md:text-[1.7rem]">{name}</h3>
        <p className="mt-4 text-[1rem] leading-relaxed text-white/90">{step.description}</p>
      </article>
    </Reveal>
  );
}

function Photo({
  src,
  position,
  className = "",
  alt = "",
}: {
  src: string;
  position: string;
  className?: string;
  alt?: string;
}) {
  return (
    <Reveal className={className}>
      <div className="relative h-full min-h-[260px] overflow-hidden rounded-[32px]">
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" style={{ objectPosition: position }} />
      </div>
    </Reveal>
  );
}

export function ProcessSection() {
  return (
    <section
      id="how-we-work"
      className="scroll-mt-24 bg-ax-surface py-20 lg:py-28"
      aria-labelledby="process-heading"
    >
      <div className="ax-container grid gap-5 lg:grid-cols-3 lg:gap-6">
        {/* heading (row 1, right two columns) */}
        <Reveal className="flex flex-col justify-center lg:col-span-2 lg:col-start-2 lg:row-start-1 lg:pl-10">
          <p className="text-lg font-medium text-[#0088fc]">How It Works</p>
          <h2
            id="process-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ax-navy md:text-5xl lg:text-[3.6rem]"
          >
            {PROCESS_COPY.h2}
          </h2>
        </Reveal>

        <StepCard index={0} className="lg:col-start-1 lg:row-start-1" />

        <Photo
          src="/images/accutax-about-consultation.jpg"
          position="22% 50%"
          className="hidden lg:col-start-1 lg:row-start-2 lg:block"
        />
        <StepCard index={1} className="lg:col-start-2 lg:row-start-2" />

        {/* intro + CTA (row 2, right column) */}
        <Reveal className="flex flex-col justify-center lg:col-start-3 lg:row-start-2 lg:pl-4">
          <p className="text-lg leading-relaxed text-ax-text-muted">{PROCESS_COPY.intro}</p>
          <div className="mt-8 flex items-center gap-2">
            <Link
              href="/#contact"
              className={`inline-flex items-center rounded-lg ${BRAND_GRADIENT} px-7 py-4 text-[0.95rem] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(0,136,252,0.7)] transition hover:brightness-110`}
            >
              {PROCESS_COPY.cta}
            </Link>
            <Link
              href="/#contact"
              aria-label={PROCESS_COPY.cta}
              tabIndex={-1}
              className={`group inline-flex h-[54px] w-[54px] items-center justify-center rounded-lg ${BRAND_GRADIENT} text-white shadow-[0_8px_22px_-8px_rgba(0,136,252,0.7)] transition hover:brightness-110`}
            >
              <svg viewBox="0 0 16 16" className="h-5 w-5 transition group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                <path d="M4.5 11.5l7-7M6 4.5h5.5V10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </Reveal>

        <Photo
          src="/images/accutax-hero-desk.jpg"
          position="85% 50%"
          className="lg:col-span-2 lg:col-start-1 lg:row-start-3"
        />
        <StepCard index={2} className="lg:col-start-3 lg:row-start-3" />

        <StepCard index={3} className="lg:col-start-1 lg:row-start-4" />
        <Photo
          src="/images/accutax-about-consultation.jpg"
          position="80% 40%"
          className="hidden lg:col-start-2 lg:row-start-4 lg:block"
        />
        <StepCard index={4} className="lg:col-start-3 lg:row-start-4" />
      </div>
    </section>
  );
}
