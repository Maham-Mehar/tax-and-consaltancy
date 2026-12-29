"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { OutlineArrowLink } from "@/components/design-system/buttons";
import { AboutSectionEyebrow, AboutSectionTwoLineTitle } from "@/features/about/about-section-heading";
import { SERVICES_PAGE_COPY } from "./services-page-content";
import { ServicesShowcaseCategoryTabs } from "./services-showcase-category-tabs";

type TabId = (typeof SERVICES_PAGE_COPY.madeClear.tabs)[number]["id"];

const PRIMARY_CTA = { label: "Book a Consultation", href: "/book-a-consultation" } as const;
const MEDIA_CTA = { label: "Tax Clarity Starts Here", href: "/book-a-consultation" } as const;

type ServicesPageSplitShowcaseProps = {
  eyebrow: string;
  gridPaddingClass: string;
  textColumnMinHeightClass: string;
  imageColumnClass: string;
  showcaseFrameClass: string;
};

export function ServicesPageSplitShowcase({
  eyebrow,
  gridPaddingClass,
  textColumnMinHeightClass,
  imageColumnClass,
  showcaseFrameClass,
}: ServicesPageSplitShowcaseProps) {
  const { madeClear, splitBlock } = SERVICES_PAGE_COPY;
  const tabs = madeClear.tabs;
  const tabListId = useId();
  const [activeId, setActiveId] = useState<TabId>(tabs[0].id);
  const [tabsHoverPaused, setTabsHoverPaused] = useState(false);
  const panel = splitBlock.panels[activeId];

  const advanceTab = useCallback(() => {
    setActiveId((current) => {
      const index = tabs.findIndex((tab) => tab.id === current);
      return tabs[(index + 1) % tabs.length].id;
    });
  }, [tabs]);

  useEffect(() => {
    if (tabsHoverPaused) return;
    const timer = window.setInterval(advanceTab, splitBlock.autoIntervalMs);
    return () => window.clearInterval(timer);
  }, [advanceTab, tabsHoverPaused, splitBlock.autoIntervalMs]);

  return (
    <div className="relative z-10">
      <div className={gridPaddingClass}>
        <div
          className="col-span-full flex justify-center pb-3 sm:pb-3.5 lg:col-span-12 lg:pb-4"
          onMouseEnter={() => setTabsHoverPaused(true)}
          onMouseLeave={() => setTabsHoverPaused(false)}
          onFocusCapture={() => setTabsHoverPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setTabsHoverPaused(false);
            }
          }}
        >
          <ServicesShowcaseCategoryTabs
            className="w-full max-w-[min(100%,100%)] lg:max-w-[min(100%,56rem)] xl:max-w-[min(100%,64rem)]"
            activeId={activeId}
            onActiveIdChange={setActiveId}
            tabListId={tabListId}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-5">
          <div
            role="tabpanel"
            id={`${tabListId}-panel`}
            aria-labelledby={`${tabListId}-${activeId}`}
            className={textColumnMinHeightClass}
          >
            <AboutSectionEyebrow className="text-[#3dd4ff]">{eyebrow}</AboutSectionEyebrow>
            <AboutSectionTwoLineTitle
              key={activeId}
              id="about-services-heading"
              line1={panel.headlineLine1}
              line2={panel.headlineLine2}
              className="mt-4 text-white"
            />
            <p
              key={`${activeId}-desc`}
              className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-[0.9375rem] lg:max-w-md xl:max-w-lg xl:text-base"
            >
              {panel.description}
            </p>
            <OutlineArrowLink href={PRIMARY_CTA.href} className="mt-8 sm:mt-9">
              {PRIMARY_CTA.label}
            </OutlineArrowLink>
          </div>
        </div>

        <div className={imageColumnClass}>
          <div className="relative w-full">
            <div className={showcaseFrameClass}>
              <Image
                key={panel.image.src}
                src={panel.image.src}
                alt={panel.image.alt}
                fill
                className="object-cover object-center transition-opacity duration-500"
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
            </div>

            <Link
              href={MEDIA_CTA.href}
              className="group absolute bottom-4 right-4 z-20 flex max-w-[min(100%,17rem)] items-center gap-0 overflow-hidden rounded-lg bg-white shadow-[0_16px_48px_-20px_rgba(7,22,48,0.45)] transition hover:shadow-[0_20px_56px_-18px_rgba(0,23,50,0.4)] sm:bottom-6 sm:right-6"
            >
              <span className="px-4 py-3.5 font-display text-sm font-semibold text-[#001732] sm:px-5 sm:text-[0.9375rem]">
                {MEDIA_CTA.label}
              </span>
              <span
                className="flex h-full min-h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center bg-[#001732] text-white transition group-hover:bg-[#0a2a4d] sm:min-h-[3.5rem] sm:w-[3.5rem]"
                aria-hidden
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/90">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
                    <path d="M9 7.5v9l7.5-4.5L9 7.5Z" />
                  </svg>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}