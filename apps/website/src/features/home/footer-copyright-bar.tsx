import Link from "next/link";
import { FOOTER_COPY } from "./data/homepage-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";
const NAVY = "#06265B";
const SKY = "#D9ECFA";
const LAYER_CLASS = "h-10 w-full sm:h-11";

function CopyrightBarWave() {
  return (
    <svg
      viewBox="0 0 1440 44"
      preserveAspectRatio="none"
      className="block h-full w-full"
      aria-hidden
    >
      <path fill={NAVY} d="M0 44V28C360 12 720 8 1080 16C1260 20 1380 22 1440 24V44H0Z" />
    </svg>
  );
}

export function FooterCopyrightBar() {
  return (
    <div className="relative z-[2] w-full overflow-x-hidden">
      <div className={LAYER_CLASS} style={{ backgroundColor: SKY }}>
        <CopyrightBarWave />
      </div>
      <div className={`-mt-px ${LAYER_CLASS} text-white`} style={{ backgroundColor: NAVY }}>
        <div
          className={`${PAGE_GUTTER} flex h-full flex-col items-center justify-center gap-2 lg:flex-row lg:justify-between lg:gap-10`}
        >
          <p className="text-center text-[0.6875rem] font-normal leading-none text-white sm:text-xs lg:text-left">
            {FOOTER_COPY.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 lg:justify-end lg:gap-6">
            <span className="hidden h-7 w-px shrink-0 bg-white/25 lg:block" aria-hidden />

            {FOOTER_COPY.policyLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[0.6875rem] font-medium leading-none text-white transition hover:text-white/90 sm:text-xs"
              >
                {item.label}
              </Link>
            ))}

            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/14 bg-[#051f4a] px-2.5 py-1.5 text-[0.5625rem] font-bold leading-none tracking-[0.12em] text-white sm:text-[0.6rem]">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-[#34d399]" fill="currentColor" aria-hidden>
                <path d="M8 1.4 2.4 3.4v4.7c0 3.2 2.4 6.1 5.6 7.1 3.2-1 5.6-3.9 5.6-7.1V3.4L8 1.4Zm-.9 7.5-1.8-1.8 1-1 .8.8 2.4-2.4 1 1-3.4 3.4Z" />
              </svg>
              {FOOTER_COPY.trustedLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}