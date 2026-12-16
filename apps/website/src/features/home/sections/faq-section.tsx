"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { FAQ_COPY, FAQ_ITEMS } from "../data/homepage-content";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section
      id="faqs"
      className="scroll-mt-24 border-b border-ax-border bg-ax-bg-secondary py-20 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="ax-container max-w-3xl">
        <h2
          id="faq-heading"
          className="font-display text-3xl font-semibold text-ax-navy md:text-4xl"
        >
          {FAQ_COPY.h2}
        </h2>
        <ul className="mt-10">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <li key={item.question} className="border-t border-ax-border last:border-b">
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-6 py-5 text-left"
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
                      <p className="pb-5 text-sm leading-relaxed text-ax-text-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}