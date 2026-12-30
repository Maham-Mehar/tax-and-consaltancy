"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type Dispatch, type SetStateAction } from "react";
import { AboutSectionHeader } from "@/features/about/about-section-heading";
import { FAQ_COPY, FAQ_ITEMS } from "../data/homepage-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

type FaqItem = (typeof FAQ_ITEMS)[number];
type FaqCopy = typeof FAQ_COPY;

function FaqColumn({
  items,
  indices,
  openIndex,
  setOpenIndex,
  reduced,
}: {
  items: readonly FaqItem[];
  indices: number[];
  openIndex: number | null;
  setOpenIndex: Dispatch<SetStateAction<number | null>>;
  reduced: boolean | null;
}) {
  return (
    <ul className="list-none">
      {indices.map((index) => {
        const item = items[index];
        const isOpen = openIndex === index;
        return (
          <li key={item.question} className="border-b border-ax-border">
            <button
              type="button"
              className="flex w-full items-start justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="font-medium text-ax-text">{item.question}</span>
              <span className="shrink-0 font-mono text-ax-accent-soft" aria-hidden>
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-sm leading-relaxed text-ax-text-muted">{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function FaqSection({
  topSpacing = "default",
  copy = FAQ_COPY,
  items = FAQ_ITEMS,
}: {
  topSpacing?: "default" | "tight";
  copy?: FaqCopy;
  items?: readonly FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();
  const topSpacingClass = topSpacing === "tight" ? "mt-8 lg:mt-10" : "mt-12 lg:mt-16";
  const leftColumnIndices = items.map((_, index) => index).filter((index) => index % 2 === 0);
  const rightColumnIndices = items.map((_, index) => index).filter((index) => index % 2 === 1);

  return (
    <section
      id={copy.sectionId}
      className={`scroll-mt-24 pb-16 lg:pb-20 ${topSpacingClass}`}
      aria-labelledby={copy.headingId}
    >
      <div className={PAGE_GUTTER}>
        <AboutSectionHeader id={copy.headingId} eyebrow={copy.eyebrow} title={copy.h2} />

        <div className="mt-8 grid items-start gap-x-10 md:grid-cols-2 md:gap-x-12 lg:mt-10">
          <FaqColumn
            items={items}
            indices={leftColumnIndices}
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
            reduced={reduced}
          />
          <FaqColumn
            items={items}
            indices={rightColumnIndices}
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
            reduced={reduced}
          />
        </div>
      </div>
    </section>
  );
}