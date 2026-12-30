"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Open_Sans } from "next/font/google";
import { AnimatePresence, motion, usePresence } from "framer-motion";
import { STAGE_FOCUS, STAGE_SRC } from "./hero/hero-stage";
import {
  HERO_SLIDES,
  HERO_TRUST_POINTS,
  HERO_UI,
  type HeroSlide,
} from "./data/homepage-content";

const heroFont = Open_Sans({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const HeroCoinCanvas = dynamic(
  () => import("./hero/hero-coin-canvas").then((m) => m.HeroCoinCanvas),
  { ssr: false },
);

const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/* --------------------------------- Timing ---------------------------------- */

/** How long each slide stays before auto-advancing. */
const SLIDE_DURATION_MS = 7000;
// Text crossfade: new copy fades in quickly; old dissolves slowly and lingers as a faint ghost.
const TEXT_IN_MS = 1500;
const TEXT_OUT_MS = 2600;
/** The CTA pill is one shape whose width morphs from the old label to the new one. */
const CTA_RESIZE_S = 1.3;
/** The eyebrow verb is typed out: pause, then one letter per step. */
const TYPE_START_MS = 400;
const TYPE_CHAR_MS = 120;

/** pre = mounted but not yet revealed, in = visible, out = dissolving away */
type Phase = "pre" | "in" | "out";

const fadeStyle = (phase: Phase, reduced: boolean, delayMs = 0): CSSProperties => {
  if (phase === "pre") return { opacity: 0 };
  if (phase === "in")
    return {
      opacity: 1,
      transition: `opacity ${reduced ? 250 : TEXT_IN_MS}ms cubic-bezier(0.25, 0.1, 0.25, 1) ${reduced ? 0 : delayMs}ms`,
    };
  return { opacity: 0, transition: `opacity ${reduced ? 250 : TEXT_OUT_MS}ms cubic-bezier(0.15, 0.6, 0.3, 1)` };
};

/** prefers-reduced-motion, SSR-safe (server and first client render agree on `false`). */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/* -------------------------------- Slide copy ------------------------------- */

const eyebrowClass = "mb-4 block text-[13px] font-semibold tracking-[0.02em] md:text-[16px] lg:mb-5";
const titleClass = `${heroFont.className} text-[clamp(2.1rem,min(4.6vw,8.4vh),4.6rem)] font-bold leading-[1.14] tracking-[-0.005em]`;
// width tuned so each slide description wraps to the same 3 lines on desktop
const descClass = "mt-5 block max-w-[34rem] text-[0.88rem] leading-[1.65] md:line-clamp-3 md:text-[0.98rem] lg:mt-6";
const ctaClass = `${heroFont.className} group relative inline-flex items-center gap-3 rounded-lg py-2 pe-2 ps-6 text-[0.9rem] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-[0.95rem]`;

function TitleLine({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [before, after] = text.split(accent);
  return (
    <>
      {before}
      <span className="text-[#6b4dff] [text-shadow:0_0_28px_rgba(90,60,244,0.45)]">{accent}</span>
      {after}
    </>
  );
}

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
    <path d="M5 11L11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Invisible copy of a slide: reserves the tallest layout and measures its CTA. */
const SlideSizer = ({ slide, ctaRef }: { slide: HeroSlide; ctaRef: (el: HTMLSpanElement | null) => void }) => (
  <div>
    <span className={eyebrowClass}>
      [ {HERO_UI.eyebrowLead} <span className="inline-block whitespace-nowrap px-1.5">{slide.verb}_</span> ]
    </span>
    <div className={titleClass}>
      {slide.titleLines.map((line) => (
        <span key={line} className="block whitespace-nowrap">
          {line}
        </span>
      ))}
    </div>
    <span className={descClass}>{slide.description}</span>
    <span className="mt-8 block lg:mt-9">
      <span ref={ctaRef} className={ctaClass}>
        <span className="whitespace-nowrap">{slide.cta.label}</span>
        <span className="inline-block h-7 w-7" />
      </span>
    </span>
  </div>
);

type SlideLayerProps = {
  slide: HeroSlide;
  animateIn: boolean;
  reduced: boolean;
  /** measured widths (px) of the previous and this slide's CTA; 0 until measured */
  ctaFrom: number;
  ctaTo: number;
};

/** One live slide layer. Reveals on mount and dissolves out when removed. */
const SlideLayer = ({ slide, animateIn, reduced, ctaFrom, ctaTo }: SlideLayerProps) => {
  const [isPresent, safeToRemove] = usePresence();
  const [phase, setPhase] = useState<Phase>(animateIn ? "pre" : "in");

  useEffect(() => {
    if (isPresent) {
      // Two frames so the browser paints the hidden state before transitioning.
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setPhase("in"));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    setPhase("out");
    const timer = setTimeout(() => safeToRemove?.(), (reduced ? 250 : TEXT_OUT_MS) + 50);
    return () => clearTimeout(timer);
  }, [isPresent, safeToRemove, reduced]);

  const [typed, setTyped] = useState(reduced ? slide.verb.length : 0);
  const typingDone = typed >= slide.verb.length;
  useEffect(() => {
    if (phase !== "in") return;
    if (reduced) {
      setTyped(slide.verb.length);
      return;
    }
    if (typingDone) return;
    const timer = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? TYPE_START_MS : TYPE_CHAR_MS);
    return () => clearTimeout(timer);
  }, [phase, reduced, typed, typingDone, slide.verb.length]);

  const leaving = phase === "out";
  const text = (delayMs = 0) => fadeStyle(phase, reduced, delayMs);
  // Shapes shared by every slide swap instantly so they read as one constant element.
  const constant: CSSProperties = { opacity: leaving ? 0 : 1 };
  const morphWidth = animateIn && !reduced && ctaFrom > 0 && ctaTo > 0;

  return (
    <div className={cx(leaving && "pointer-events-none")} aria-hidden={leaving || undefined}>
      <span className={cx(eyebrowClass, "text-white")}>
        <span style={constant}>
          <span className="text-[#8f7bff]">[</span> {HERO_UI.eyebrowLead}
        </span>{" "}
        <span className="relative inline-block whitespace-nowrap px-1.5 text-[#b3a6ff]" style={constant}>
          <span className="absolute inset-0 rounded-[4px] border border-[#7b61ff]/70 bg-[#6b4dff]/20" aria-hidden />
          <span className="sr-only">{slide.verb}</span>
          <span className="relative" aria-hidden>
            {slide.verb.slice(0, typed)}
          </span>
          <motion.span
            aria-hidden
            className="relative inline-block text-white"
            animate={reduced || !typingDone ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
            transition={
              reduced || !typingDone
                ? { duration: 0 }
                : { duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity }
            }
          >
            _
          </motion.span>
        </span>{" "}
        <span style={constant}>
          <span className="text-[#8f7bff]">]</span>
        </span>
      </span>

      <h1
        id={leaving ? undefined : HERO_UI.sectionHeadingId}
        className={cx(titleClass, "text-white")}
        style={text()}
      >
        {slide.titleLines.map((line) => (
          <span key={line} className="block whitespace-nowrap">
            <TitleLine text={line} accent={slide.accent} />
          </span>
        ))}
      </h1>

      <p className={cx(descClass, "text-white/85")} style={text()}>
        {slide.description}
      </p>

      <span className="mt-8 flex lg:mt-9">
        <motion.span
          className="relative block"
          initial={morphWidth ? { width: ctaFrom } : false}
          animate={morphWidth ? { width: ctaTo } : undefined}
          transition={{ duration: CTA_RESIZE_S, ease: [0.65, 0, 0.35, 1] }}
        >
          <Link href={slide.cta.href} className={cx(ctaClass, morphWidth && "w-full")} tabIndex={leaving ? -1 : undefined}>
            {/* pill at z-0, text at z-1, so the incoming pill never covers the outgoing label */}
            <span
              className="absolute inset-0 z-0 rounded-lg bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)] transition group-hover:brightness-110"
              style={constant}
            />
            <span className="relative z-[1] min-w-0 flex-1 overflow-hidden whitespace-nowrap text-left" style={text()}>
              {slide.cta.label}
            </span>
            <span
              className="relative z-[1] inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white text-[#0136e9] transition group-hover:rotate-45"
              style={constant}
            >
              <ArrowIcon />
            </span>
          </Link>
        </motion.span>
      </span>
    </div>
  );
};

/* ----------------------------------- Hero ---------------------------------- */

export function HeroSection() {
  const reduced = usePrefersReducedMotion();

  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  // First slide is visible for SSR / LCP; later slides crossfade in via `animateIn`.
  const [hasSwitched, setHasSwitched] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsedRef = useRef(0);
  const activeRef = useRef(0);

  const running = inView && pageVisible && !reduced;
  const runningRef = useRef(running);
  useEffect(() => {
    runningRef.current = running;
    activeRef.current = active;
  }, [running, active]);

  const goTo = useCallback((index: number) => {
    elapsedRef.current = 0;
    setHasSwitched(true);
    setPrev(activeRef.current);
    setActive((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const ctaSizerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [ctaWidths, setCtaWidths] = useState<number[]>([]);
  useEffect(() => {
    const measure = () => setCtaWidths(ctaSizerRefs.current.map((el) => el?.offsetWidth ?? 0));
    measure();
    const observer = new ResizeObserver(measure);
    ctaSizerRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // pause when the hero scrolls out of view or the tab is hidden
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(el);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // auto-advance timer; also drives the active pagination fill without re-rendering per frame
  useEffect(() => {
    progressRefs.current.forEach((bar, i) => {
      if (bar) bar.style.transform = `scaleX(${i === active && reduced ? 1 : 0})`;
    });
    if (reduced) return;

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (runningRef.current) elapsedRef.current += now - last;
      last = now;
      const progress = Math.min(elapsedRef.current / SLIDE_DURATION_MS, 1);
      const bar = progressRefs.current[active];
      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (progress >= 1) {
        goTo(active + 1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, goTo]);

  const slide = HERO_SLIDES[active];

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-labelledby={HERO_UI.sectionHeadingId}
      className="mx-4 my-6 sm:mx-8 lg:mx-18 lg:my-8"
    >
      <div className="relative isolate flex flex-col overflow-hidden rounded-[18px] bg-[#05072e] text-white md:h-[calc(100svh-136px)] md:max-h-[1000px] md:min-h-[560px] lg:h-[calc(100svh-152px)]">
        {/* ---------- Stage: podium render, legibility shade, 3D coin ----------
            Mobile: its own block under the copy. md+: the background of the whole card. */}
        <div
          className="pointer-events-none relative order-3 -mt-4 h-[420px] [mask-image:linear-gradient(to_bottom,transparent,black_20%)] md:absolute md:inset-0 md:-z-10 md:order-none md:mt-0 md:h-auto md:[mask-image:none]"
          aria-hidden
        >
          <Image
            src={STAGE_SRC}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: `${STAGE_FOCUS.x * 100}% ${STAGE_FOCUS.y * 100}%` }}
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#03051f]/85 via-[#03051f]/35 to-transparent md:block" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#03051f]/70 to-transparent" />
          <HeroCoinCanvas variant="fullBleed" />
        </div>

        {/* ---------- Copy ---------- */}
        <div className="order-2 flex flex-1 items-center px-6 pt-12 sm:px-10 md:order-none md:pt-6 xl:px-[72px]">
          {/* every slide stacks in one grid cell: invisible sizers pin the block to the
              tallest slide, so nothing shifts while outgoing and incoming copy overlap */}
          <div className="grid w-full max-w-[640px]">
            {HERO_SLIDES.map((s, i) => (
              <div key={s.id} className="invisible [grid-area:1/1]" aria-hidden>
                <SlideSizer
                  slide={s}
                  ctaRef={(el) => {
                    ctaSizerRefs.current[i] = el;
                  }}
                />
              </div>
            ))}
            <AnimatePresence initial={false}>
              <div key={slide.id} className="[grid-area:1/1]">
                <SlideLayer
                  slide={slide}
                  animateIn={hasSwitched}
                  reduced={reduced}
                  ctaFrom={ctaWidths[prev] ?? 0}
                  ctaTo={ctaWidths[active] ?? 0}
                />
              </div>
            </AnimatePresence>
          </div>
        </div>

        {/* ---------- Bottom rail: pagination left, trust points right ---------- */}
        <div className="relative z-[3] order-4 flex flex-col-reverse gap-5 px-6 pb-6 pt-2 sm:px-10 md:order-none md:flex-row md:items-end md:justify-between md:pb-8 md:pt-0 xl:px-[72px] xl:pb-10">
          <div
            className="flex items-center gap-2"
            role="group"
            aria-label={HERO_UI.slidePickerAriaLabel}
          >
            {HERO_SLIDES.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show slide ${i + 1}: ${s.titleLines.join(" ")}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex h-5 cursor-pointer items-center focus-visible:outline-none"
                >
                  <span
                    className={cx(
                      "relative block overflow-hidden rounded-full bg-white/35 transition-[width,height,background-color] duration-500 ease-out group-hover:bg-white/60 group-focus-visible:ring-2 group-focus-visible:ring-[#8f7bff]",
                      isActive ? "h-1.5 w-10 xl:w-14" : "h-2 w-2",
                    )}
                  >
                    <span
                      ref={(el) => {
                        progressRefs.current[i] = el;
                      }}
                      className="absolute inset-0 origin-left rounded-full bg-white"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
              {HERO_UI.trustRailLabel}
            </p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {HERO_TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[13px] font-medium text-white/90 md:text-[14px]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6b4dff]/30 ring-1 ring-[#8f7bff]/60">
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
