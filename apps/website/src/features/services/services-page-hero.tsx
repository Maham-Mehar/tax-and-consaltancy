import Image from "next/image";
import Link from "next/link";
import { SERVICES_PAGE_COPY } from "./services-page-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

/** Center plaque with angled lower corners (reference-style). */
const TITLE_PLAQUE_CLIP =
  "polygon(0 0, 100% 0, 100% calc(100% - 1.125rem), calc(100% - 1.75rem) 100%, 1.75rem 100%, 0 calc(100% - 1.125rem))";

export function ServicesPageHero() {
  const { hero, breadcrumbs } = SERVICES_PAGE_COPY;

  return (
    <section className="bg-white" aria-labelledby="services-hero-heading">
      <div className="relative h-[12.5rem] sm:h-[16rem] md:h-[18.5rem] lg:h-[21rem]">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          className="object-cover object-[center_28%]"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[#1a2836]/50" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a1624]/25 via-transparent to-[#0a1624]/35"
          aria-hidden
        />
      </div>

      <div className="relative z-10 -mt-[4.25rem] flex justify-center px-4 sm:-mt-[4.75rem] md:-mt-20 lg:-mt-[5.25rem]">
        <div
          className="w-full max-w-[min(100%,42rem)] bg-[#0b1e2d] px-8 pb-10 pt-8 text-center shadow-[0_24px_60px_-28px_rgba(7,18,32,0.75)] sm:px-12 sm:pb-11 sm:pt-9 md:px-16 lg:max-w-[44rem] lg:px-20 lg:pb-12 lg:pt-10"
          style={{ clipPath: TITLE_PLAQUE_CLIP }}
        >
          <h1
            id="services-hero-heading"
            className="font-display text-[1.65rem] font-bold uppercase tracking-[0.06em] text-white sm:text-[2rem] md:text-[2.35rem] lg:text-[2.5rem]"
          >
            {hero.title}
          </h1>
          <nav
            className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm sm:mt-4"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="font-medium text-[#3dd4ff] transition hover:text-[#01c2fd]">
              {breadcrumbs.home}
            </Link>
            <span className="text-white/55" aria-hidden>
              →
            </span>
            <span className="font-medium text-white/90">{breadcrumbs.current}</span>
          </nav>
        </div>
      </div>

      <div className={`${PAGE_GUTTER} pb-10 pt-8 sm:pb-12 sm:pt-10 lg:pb-14 lg:pt-12`}>
        <div className="grid gap-8 md:grid-cols-[minmax(0,0.95fr)_1px_minmax(0,1.2fr)] md:items-start md:gap-10 lg:gap-14">
          <p className="font-display text-xl font-bold leading-snug text-[#0088fc] sm:text-[1.35rem] lg:text-[1.5rem]">
            {hero.introLead}
          </p>
          <div className="hidden min-h-[4.5rem] w-px bg-ax-navy/85 md:block" aria-hidden />
          <p className="text-sm leading-[1.85] text-[#5a6d85] sm:text-[0.9375rem]">
            {hero.introBody}
          </p>
        </div>
      </div>
    </section>
  );
}