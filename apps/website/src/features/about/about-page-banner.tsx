import Image from "next/image";
import Link from "next/link";
import { ABOUT_PAGE_COPY } from "./about-page-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

const TAB_W = "clamp(11rem, 34vw, 17.5rem)";

export function AboutPageBanner() {
  const { banner, breadcrumbs } = ABOUT_PAGE_COPY;

  return (
    <section className="bg-white" aria-labelledby="about-page-banner-heading">
      <div className={`${PAGE_GUTTER} pb-2 pt-6 sm:pt-8`}>
        <div className="relative min-h-[210px] sm:min-h-[260px] lg:min-h-[320px]">
          <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border-0 outline-none ring-0 sm:rounded-[2.25rem] lg:rounded-[2.5rem]">
            <Image
              src={banner.image.src}
              alt={banner.image.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,22,48,0.55)_0%,rgba(7,22,48,0.72)_100%)]"
              aria-hidden
            />
            <h1
              id="about-page-banner-heading"
              className="absolute inset-0 flex items-center justify-center px-6 pb-10 text-center font-display text-[2.35rem] font-bold tracking-tight text-white sm:pb-12 sm:text-[2.75rem] md:text-[3.25rem] lg:pb-14 lg:text-[3.5rem]"
            >
              {banner.title}
            </h1>
          </div>

          <nav
            className="absolute bottom-0 right-0 z-10 flex min-h-[3.25rem] items-center justify-end gap-2 rounded-tl-[2.35rem] rounded-br-[1.75rem] border-0 bg-white px-5 py-3 text-sm shadow-[-2px_-2px_0_0_#ffffff] outline-none ring-0 sm:min-h-[3.5rem] sm:rounded-tl-[2.65rem] sm:rounded-br-[2.25rem] sm:px-6 lg:rounded-tl-[3rem] lg:rounded-br-[2.5rem]"
            style={{ width: TAB_W }}
            aria-label="Breadcrumb"
          >
            <Link href="/" className="text-[#5a6d85] transition hover:text-[#0088fc]">
              {breadcrumbs.home}
            </Link>
            <span className="text-[#0088fc]/80" aria-hidden>
              →
            </span>
            <span className="font-semibold text-[#0088fc]">{breadcrumbs.current}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}