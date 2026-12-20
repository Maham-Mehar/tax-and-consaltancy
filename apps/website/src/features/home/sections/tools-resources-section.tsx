import Image from "next/image";
import type { ReactNode } from "react";
import { GradientArrowLink, SecondaryArrowAffordance } from "@/components/design-system/buttons";
import { TOOL_RESOURCES, TOOLS_COPY } from "../data/homepage-content";

const TOOLS_HERO_IMAGE = "/images/AccuTax-Laptop-Orbit.png";
const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

const PORTAL_ICONS: Record<(typeof TOOL_RESOURCES)[number]["id"], ReactNode> = {
  "fbr-iris": (
    <>
      <path d="M8 4h8v3H8zM7 8.5h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" />
      <path d="M10 13h4M10 16h3" strokeLinecap="round" />
    </>
  ),
  secp: (
  <>
    <path d="M5 18V8.5 12 5l7 3.5V18M9.5 18v-5h5v5M12 8.5v3.5" strokeLinecap="round" strokeLinejoin="round" />
  </>
  ),
  pra: (
    <>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
    </>
  ),
};

function PortalCard({ tool }: { tool: (typeof TOOL_RESOURCES)[number] }) {
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full w-full min-h-[15.5rem] overflow-hidden rounded-[1.35rem] border border-white/90 bg-[linear-gradient(135deg,rgba(255,255,255,0.96)_0%,rgba(248,252,255,0.88)_100%)] shadow-[0_22px_50px_-32px_rgba(15,40,80,0.28)] backdrop-blur-sm transition hover:shadow-[0_28px_60px_-30px_rgba(0,136,252,0.28)] sm:min-h-[16.5rem] sm:rounded-[1.5rem] lg:min-h-[17rem]"
    >
      <div className="relative z-10 flex h-full min-w-0 flex-1 flex-col p-5 pr-[44%] sm:p-6 sm:pr-[42%]">
        <div className="flex items-start gap-3 sm:gap-3.5">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1e4a] text-white sm:h-14 sm:w-14 sm:rounded-[14px]">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 sm:h-7 sm:w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              aria-hidden
            >
              {PORTAL_ICONS[tool.id]}
            </svg>
          </span>
          <h3 className="min-w-0 pt-0.5 font-display text-lg font-semibold leading-[1.22] text-ax-navy sm:text-xl">
            <span className="block whitespace-nowrap">{tool.titleLines[0]}</span>
            <span className="block whitespace-nowrap">{tool.titleLines[1]}</span>
          </h3>
        </div>

        <p className="mt-3 max-w-[11.75rem] text-[0.875rem] leading-relaxed text-ax-text-muted sm:max-w-[12.75rem] sm:text-[0.9375rem] lg:max-w-[13.75rem]">
          {tool.description}
        </p>

        <SecondaryArrowAffordance className="mt-auto pt-4">{tool.cta}</SecondaryArrowAffordance>
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[56%] sm:w-[54%]"
        aria-hidden
      >
        <Image
          src={tool.image}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 260px"
          className="object-cover"
          style={{ objectPosition: tool.imagePosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8fbfe] from-0% via-[#f8fbfe]/90 via-[32%] to-transparent to-100%" />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.72)_22%,transparent_48%)]" />
      </div>
    </a>
  );
}

export function ToolsResourcesSection() {
  return (
    <section
      id="tools"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(165deg,#f7fafd_0%,#edf4fb_45%,#f5f9fc_100%)] py-16 lg:py-24"
      aria-labelledby="tools-heading"
    >
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#0088fc]/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-[#0136e9]/6 blur-3xl"
        aria-hidden
      />

      <div className={`${PAGE_GUTTER} relative`}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ax-accent sm:text-xs">
              {TOOLS_COPY.eyebrow}
            </p>
            <h2
              id="tools-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-ax-navy md:text-4xl"
            >
              {TOOLS_COPY.h2}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ax-text-muted md:text-lg">{TOOLS_COPY.intro}</p>
            <GradientArrowLink href="#tools-portals" className="mt-8">
              {TOOLS_COPY.exploreCta}
            </GradientArrowLink>
          </div>

          <div className="relative mx-auto w-full max-w-[min(100%,26rem)] sm:max-w-xl md:max-w-2xl lg:mx-0 lg:ml-auto lg:max-w-[34rem] xl:max-w-[35rem]">
            <Image
              src={TOOLS_HERO_IMAGE}
              alt=""
              width={1024}
              height={1024}
              sizes="(max-width: 768px) 90vw, (max-width: 1280px) 514px, 546px"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <ul
          id="tools-portals"
          className="mt-12 grid list-none gap-5 scroll-mt-28 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:items-stretch"
        >
          {TOOL_RESOURCES.map((tool) => (
            <li key={tool.id} className="flex min-h-0">
              <PortalCard tool={tool} />
            </li>
          ))}
        </ul>

  
      </div>
    </section>
  );
}