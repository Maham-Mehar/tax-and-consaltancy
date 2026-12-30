"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GradientArrowLink } from "@/components/design-system/buttons";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionEyebrow } from "./about-section-heading";
import { AboutPageServicesSplit } from "./about-page-services-split";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

const ABOUT_SERVICES_AUTO_SLIDE_MS = ABOUT_PAGE_COPY.services.carousel.autoSlideMs;
const ABOUT_SERVICES_SLIDE_MS = ABOUT_PAGE_COPY.services.carousel.slideTransitionMs;

type ServiceCard = (typeof ABOUT_PAGE_COPY.services.cards)[number];

function CardArrowChip({ compact }: { compact?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-white ${
        compact ? "bg-[#0088fc]" : "bg-[linear-gradient(135deg,#01c2fd_0%,#0088fc_48%,#0136e9_100%)]"
      } ${
        compact ? "h-7 w-7" : "h-8 w-8 sm:h-9 sm:w-9"
      }`}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        className={compact ? "h-3.5 w-3.5" : "h-4 w-4"}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ServiceShowcaseCard({
  card,
  isActive,
  animateSize,
}: {
  card: ServiceCard;
  isActive: boolean;
  animateSize: boolean;
}) {
  const tween = animateSize ? "500ms" : "0ms";

  const cardMergeGradient =
    "linear-gradient(to top, #05183E 0%, #05183E 7%, rgba(5,24,62,0.92) 14%, rgba(5,24,62,0.5) 24%, rgba(5,24,62,0.15) 32%, transparent 42%)";

  return (
    <Link
      href={card.href}
      style={{ transitionDuration: tween }}
      className={`group relative isolate box-border flex w-[11.5rem] shrink-0 flex-col overflow-hidden rounded-[14px] bg-[#05183E] shadow-none transition-[height,transform] ease-in-out sm:w-[14rem] lg:w-[15.25rem] ${
        isActive
          ? "z-20 h-[19.25rem] sm:h-[21rem] lg:h-[21.5rem]"
          : "z-10 h-[16.75rem] sm:h-[17.5rem] lg:h-[18.25rem]"
      }`}
      aria-current={isActive ? "true" : undefined}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 640px) 220px, 320px"
          style={{ transitionDuration: tween }}
          className="object-cover transition-transform ease-in-out group-hover:scale-[1.02]"
          priority={isActive}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: cardMergeGradient }}
        aria-hidden
      />

      <div
        style={{ transitionDuration: tween }}
        className={`relative z-[1] mt-auto text-white transition-[padding] ease-in-out ${
          isActive
            ? "px-3.5 pb-2.5 pt-6 sm:px-4 sm:pb-3 sm:pt-7"
            : "px-3 pb-2 pt-5 sm:px-3.5 sm:pb-2.5 sm:pt-6"
        }`}
      >
        <div className="flex items-end gap-2">
          <span
            className={`mb-0.5 h-9 w-[3.5px] shrink-0 self-end rounded-full sm:h-10 sm:w-1 ${
              isActive ? "bg-[#01c2fd]" : "invisible"
            }`}
            aria-hidden
          />
          <div className="min-w-0 flex-1 text-left">
            <p
              className="truncate font-display text-[0.88rem] font-semibold leading-snug sm:text-[0.95rem] lg:text-base"
              title={card.title}
            >
              {card.title}
            </p>
            <div
              className="mt-1 flex min-h-[2.15rem] flex-col gap-px sm:min-h-[2.35rem] sm:gap-0.5"
              title={card.subtitle.replace(/\n/g, " ")}
            >
              {card.subtitle.split("\n").slice(0, 2).map((line) => (
                <span
                  key={line}
                  className="block truncate text-[0.6rem] font-medium uppercase leading-snug tracking-[0.05em] text-[#7dd3ff]/90 sm:text-[0.65rem] lg:text-[0.68rem]"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
          <CardArrowChip compact={!isActive} />
        </div>
      </div>
    </Link>
  );
}

function AboutPageServicesCarousel() {
  const { services } = ABOUT_PAGE_COPY;
  const cards = services.cards;
  const cardCount = cards.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const stepPxRef = useRef(0);
  const slidingRef = useRef(false);

  const loopTrack = useMemo(() => [...cards, ...cards], [cards]);

  const [offsetIndex, setOffsetIndex] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [slideTransition, setSlideTransition] = useState(false);
  /** Skip height tween when jumping the infinite loop (duplicate card → first copy). */
  const [suppressSizeTween, setSuppressSizeTween] = useState(false);

  const leadIndex = offsetIndex % cardCount;

  const measureStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return 0;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  useEffect(() => {
    const step = measureStep();
    if (step > 0) {
      stepPxRef.current = step;
      setTranslateX(-offsetIndex * step);
    }
  }, [measureStep, offsetIndex]);

  const advanceSlide = useCallback(() => {
    if (slidingRef.current) return;
    const step = stepPxRef.current || measureStep();
    if (step <= 0) return;

    slidingRef.current = true;
    const nextIndex = offsetIndex + 1;
    setSlideTransition(true);
    setTranslateX(-nextIndex * step);
    setOffsetIndex(nextIndex);
  }, [measureStep, offsetIndex]);

  const handleTrackTransitionEnd = useCallback(
    (event: React.TransitionEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.propertyName !== "transform") return;
      if (!slidingRef.current) return;

      slidingRef.current = false;

      if (offsetIndex >= cardCount) {
        stepPxRef.current = stepPxRef.current || measureStep();
        setSuppressSizeTween(true);
        setOffsetIndex(0);
        setTranslateX(0);
      }

      setSlideTransition(false);
    },
    [cardCount, measureStep, offsetIndex],
  );

  useEffect(() => {
    if (!suppressSizeTween) return;
    const id = window.requestAnimationFrame(() => setSuppressSizeTween(false));
    return () => window.cancelAnimationFrame(id);
  }, [suppressSizeTween, offsetIndex]);

  useEffect(() => {
    const id = window.setInterval(advanceSlide, ABOUT_SERVICES_AUTO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [advanceSlide]);

  const goToLead = (index: number) => {
    if (slidingRef.current || index === leadIndex) return;
    slidingRef.current = false;
    const step = stepPxRef.current || measureStep();
    if (step > 0) stepPxRef.current = step;
    setSlideTransition(false);
    setOffsetIndex(index);
    setTranslateX(-index * step);
  };

  return (
    <section
      className="relative overflow-x-clip bg-white py-14 sm:py-16 lg:py-20"
      aria-labelledby={services.sectionHeadingId}
    >
      <div
        className="pointer-events-none absolute -right-16 top-6 h-56 w-56 rounded-full border border-[#0088fc]/12 sm:-right-8 sm:top-10 sm:h-72 sm:w-72"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-8 top-20 h-40 w-40 rounded-full border border-[#0088fc]/10 sm:right-16 sm:top-24 sm:h-48 sm:w-48"
        aria-hidden
      />
      <div className={`${PAGE_GUTTER} relative mx-auto max-w-7xl`}>
        <div className="grid grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-14">
          <div className="col-span-12 lg:col-span-5">
            <AboutSectionEyebrow>{services.eyebrow}</AboutSectionEyebrow>
            <h2
              id={services.sectionHeadingId}
              className="mt-3 font-display text-[1.85rem] font-bold leading-[1.1] tracking-tight text-ax-navy sm:text-[2.15rem] lg:mt-4 lg:text-[2.35rem] xl:text-[2.55rem]"
            >
              {services.headlineLead}
              <span className="mt-1 block text-[#0088fc]">{services.headlineAccent}</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ax-text-muted sm:text-[1.05rem]">
              {services.description}
            </p>
            <GradientArrowLink href={services.cta.href} className="mt-8">
              {services.cta.label}
            </GradientArrowLink>
          </div>

          <div className="col-span-12 min-w-0 lg:col-span-7 lg:-mr-18 lg:pr-0 xl:-mr-[5.75rem]">
            <div
              className="w-full max-w-[44rem] overflow-hidden sm:max-w-[46rem] lg:max-w-none"
              role="region"
              aria-label={services.carousel.regionAriaLabel}
              aria-live="polite"
            >
              <div className="flex min-h-[18.5rem] items-center sm:min-h-[20rem] lg:min-h-[20.5rem]">
                <div
                  ref={trackRef}
                  className="flex w-max items-center gap-2.5 sm:gap-3"
                  style={{
                    transform: `translate3d(${translateX}px, 0, 0)`,
                    transition: slideTransition
                      ? `transform ${ABOUT_SERVICES_SLIDE_MS}ms ease-in-out`
                      : "none",
                  }}
                  onTransitionEnd={handleTrackTransitionEnd}
                >
                  {loopTrack.map((card, trackIndex) => (
                    <ServiceShowcaseCard
                      key={`${card.title}-${trackIndex}`}
                      card={card}
                      isActive={trackIndex === offsetIndex}
                      animateSize={!slideTransition && !suppressSizeTween}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex w-full flex-wrap items-center justify-end gap-x-4 gap-y-2 sm:mt-10">
              <div
                className="hidden h-[3px] w-16 shrink-0 rounded-full bg-[#0088fc] sm:block sm:w-20 lg:w-24"
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline justify-end gap-2 sm:gap-3">
                {cards.map((card, index) => {
                  const isLead = index === leadIndex;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => goToLead(index)}
                      className={`min-w-[1.25rem] font-display transition-colors ${
                        isLead
                          ? "text-xl font-bold text-ax-navy sm:text-2xl"
                          : "text-sm font-medium text-ax-text-muted hover:text-ax-navy"
                      }`}
                      aria-label={`Show ${card.title} first`}
                      aria-current={isLead ? "true" : undefined}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type AboutPageServicesProps = {
  squareShowcaseImage?: boolean;
};

export function AboutPageServices({ squareShowcaseImage = false }: AboutPageServicesProps) {
  if (squareShowcaseImage) {
    return <AboutPageServicesSplit />;
  }
  return <AboutPageServicesCarousel />;
}