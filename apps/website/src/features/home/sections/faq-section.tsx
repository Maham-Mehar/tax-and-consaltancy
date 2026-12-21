"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type Dispatch, type SetStateAction } from "react";
import { FAQ_COPY, FAQ_ITEMS } from "../data/homepage-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

const LEFT_COLUMN_INDICES = FAQ_ITEMS.map((_, index) => index).filter((index) => index % 2 === 0);
const RIGHT_COLUMN_INDICES = FAQ_ITEMS.map((_, index) => index).filter((index) => index % 2 === 1);

function FaqColumn({
  indices,
  openIndex,
  setOpenIndex,
  reduced,
}: {
  indices: number[];
  openIndex: number | null;
  setOpenIndex: Dispatch<SetStateAction<number | null>>;
  reduced: boolean | null;
}) {
  return (
    <ul className="list-none">
      {indices.map((index) => {
        const item = FAQ_ITEMS[index];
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

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section
      id="faqs"
      className="scroll-mt-24 mt-12 pb-16 lg:mt-16 lg:pb-20"
      aria-labelledby="faq-heading"
    >
      <div className={PAGE_GUTTER}>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ax-accent sm:text-xs">
          {FAQ_COPY.eyebrow}
        </p>
        <h2
          id="faq-heading"
          className="mt-4 font-display text-3xl font-semibold tracking-tight text-ax-navy md:text-4xl"
        >
          {FAQ_COPY.h2}
        </h2>

        <div className="mt-8 grid items-start gap-x-10 md:grid-cols-2 md:gap-x-12 lg:mt-10">
          <FaqColumn
            indices={LEFT_COLUMN_INDICES}
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
            reduced={reduced}
          />
          <FaqColumn
            indices={RIGHT_COLUMN_INDICES}
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
            reduced={reduced}
          />
        </div>
      </div>
    </section>
  );
}