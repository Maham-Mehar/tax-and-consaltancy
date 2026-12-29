"use client";

import { FormEvent, useState } from "react";
import { FOOTER_COPY } from "./data/homepage-content";

export function FooterNewsletter() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="relative h-fit w-full overflow-hidden rounded-2xl border border-white/90 bg-[linear-gradient(152deg,#f8fcff_0%,#eaf5fc_45%,#d9ebf7_100%)] px-6 pb-4 pt-5 shadow-[0_20px_50px_-28px_rgba(0,100,185,0.4)]">
      <svg
        className="pointer-events-none absolute right-3 top-4 h-[3.25rem] w-[4.25rem] text-[#2ea8f4]"
        viewBox="0 0 80 56"
        fill="none"
        aria-hidden
      >
        <path
          d="M4 34 42 12 36 30h16L20 46l6-18H4Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={0.5}
          strokeLinejoin="round"
        />
        <path
          d="M54 16c4 1 8 3.5 10 8"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeDasharray="2.5 3.5"
          strokeLinecap="round"
          opacity={0.55}
        />
      </svg>

      <h2 className="pr-14 font-display text-lg font-bold leading-tight text-ax-navy">
        {FOOTER_COPY.newsletterTitle}
      </h2>
      <p className="mt-2 max-w-[15rem] text-sm font-medium leading-[1.55] text-ax-navy/85">
        {FOOTER_COPY.newsletterIntro}
      </p>

      {submitted ? (
        <p className="mt-4 text-sm font-medium text-[#0088fc]" role="status">
          Thanks — we&apos;ll be in touch.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4">
          <label className="relative block">
            <span className="sr-only">Email for updates</span>
            <span className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[#00a0f0]">
              <svg viewBox="0 0 20 20" className="h-[1.05rem] w-[1.05rem]" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden>
                <path d="M3.5 6.5 10 11l6.5-4.5M4 15h12a1.5 1.5 0 0 0 1.5-1.5V6.5A1.5 1.5 0 0 0 16 5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 15Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder={FOOTER_COPY.newsletterPlaceholder}
              className="w-full rounded-full border border-white/95 bg-white py-3 pe-12 ps-10 text-[0.8125rem] text-ax-navy shadow-[0_6px_18px_-14px_rgba(0,95,175,0.55)] placeholder:text-ax-text-muted focus:border-[#0088fc]/35 focus:outline-none focus:ring-2 focus:ring-[#0088fc]/15"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 inline-flex h-[2.125rem] w-[2.125rem] -translate-y-1/2 items-center justify-center rounded-full bg-[linear-gradient(135deg,#35cfff_0%,#0088fc_55%,#015ee0_100%)] text-white shadow-[0_6px_14px_-4px_rgba(0,136,252,0.7)] transition hover:brightness-105"
              aria-label="Subscribe to updates"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.25} aria-hidden>
                <path d="M3.5 8H12M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </label>
        </form>
      )}
    </div>
  );
}