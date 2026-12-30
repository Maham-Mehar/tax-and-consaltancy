"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GradientArrowLink } from "@/components/design-system/buttons";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionEyebrow } from "./about-section-heading";
import { AboutPageServicesSplit } from "./about-page-services-split";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";
const AUTO_SLIDE_MS = 4500;
const SLIDE_MS = 550;

type ServiceCard = (typeof ABOUT_PAGE_COPY.services.cards)[number];

function CardArrowChip({ compact }: { compact?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#0088fc] text-white shadow-sm ${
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

  return (
    <Link
      href={card.href}
      style={{ transitionDuration: tween }}
      className={`group relative box-border flex w-[11.5rem] shrink-0 flex-col overflow-hidden rounded-[14px] bg-[#061f52] transition-[height,box-shadow,transform] ease-in-out sm:w-[14rem] lg:w-[15.25rem] ${
        isActive
          ? "z-20 h-[19.25rem] shadow-[0_10px_28px_rgba(11,13,86,0.12)] sm:h-[21rem] lg:h-[21.5rem]"
          : "z-10 h-[16.75rem] shadow-[0_6px_18px_rgba(11,13,86,0.08)] sm:h-[17.5rem] lg:h-[18.25rem]"
      }`}
      aria-current={isActive ? "true" : undefined}
    >
      <div className="relative min-h-0 flex-1 bg-[#dfe8f2]">
        <Image
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 640px) 220px, 320px"
          style={{ transitionDuration: tween }}
          className="object-cover transition-transform ease-in-out group-hover:scale-[1.02]"
          priority={isActive}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#061f52] via-[#061f52]/55 to-transparent sm:h-8"
          aria-hidden
        />
      </div>

      <div
        style={{ transitionDuration: tween }}
        className={`relative shrink-0 bg-gradient-to-b from-[#0a358a] via-[#072d6e] to-[#061f52] text-white transition-[padding] ease-in-out ${
          isActive
            ? "min-h-[6.25rem] px-3.5 py-3.5 sm:min-h-[6.75rem] sm:px-4 sm:py-4"
            : "min-h-[5.5rem] px-3 py-3 sm:min-h-[6rem] sm:px-3.5 sm:py-3.5"
        }`}
      >
        <div className="flex items-end gap-2">
          <span
            className={`mb-1 shrink-0 rounded-full bg-[#01c2fd] ${isActive ? "h-9 w-[3px] sm:h-10" : "h-7 w-[2px]"}`}
            aria-hidden
          />
          <div className="min-w-0 flex-1 text-left">
            <p
              className={`font-display font-semibold leading-snug ${
                isActive ? "text-[0.95rem] sm:text-base" : "text-[0.78rem] sm:text-[0.84rem]"
              }`}
            >
              {card.title}
            </p>
            <p
              className={`mt-1 font-medium uppercase tracking-[0.11em] text-[#7dd3ff]/90 ${
                isActive ? "text-[0.62rem] sm:text-[0.68rem]" : "text-[0.55rem] sm:text-[0.6rem]"
              }`}
            >
              {card.subtitle}
            </p>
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
      setSlideTransition(false);

      if (offsetIndex >= cardCount) {
        stepPxRef.current = stepPxRef.current || measureStep();
        setOffsetIndex(0);
        setTranslateX(0);
      }
    },
    [cardCount, measureStep, offsetIndex],
  );

  useEffect(() => {
    const id = window.setInterval(advanceSlide, AUTO_SLIDE_MS);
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
    <section className="bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="about-services-heading">
      <div className={`${PAGE_GUTTER} mx-auto max-w-7xl`}>
        <div className="grid grid-cols-12 items-center gap-10 lg:gap-8 xl:gap-10">
          <div className="col-span-12 lg:col-span-4">
            <AboutSectionEyebrow>{services.eyebrow}</AboutSectionEyebrow>
            <h2
              id="about-services-heading"
              className="mt-3 font-display text-[1.85rem] font-bold leading-[1.1] tracking-tight text-ax-navy sm:text-[2.15rem] lg:mt-4 lg:text-[2.35rem] xl:text-[2.55rem]"
            >
              {services.headlineLead}
              <span className="mt-1 block text-[#0136e9]">{services.headlineAccent}</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ax-text-muted sm:text-[1.05rem]">
              {services.description}
            </p>
            <GradientArrowLink href={services.cta.href} className="mt-8">
              {services.cta.label}
            </GradientArrowLink>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <div
              className="ms-auto w-full max-w-[42.5rem] overflow-hidden sm:max-w-[43.5rem] lg:max-w-[50.25rem]"
              role="region"
              aria-label="Service highlights"
              aria-live="polite"
            >
              <div className="flex min-h-[18.5rem] items-center sm:min-h-[20rem] lg:min-h-[20.5rem]">
                <div
                  ref={trackRef}
                  className="flex w-max items-center gap-2.5 sm:gap-3"
                  style={{
                    transform: `translate3d(${translateX}px, 0, 0)`,
                    transition: slideTransition ? `transform ${SLIDE_MS}ms ease-in-out` : "none",
                  }}
                  onTransitionEnd={handleTrackTransitionEnd}
                >
                  {loopTrack.map((card, trackIndex) => (
                    <ServiceShowcaseCard
                      key={`${card.title}-${trackIndex}`}
                      card={card}
                      isActive={trackIndex === offsetIndex}
                      animateSize={!slideTransition}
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