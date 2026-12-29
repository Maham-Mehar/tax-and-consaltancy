import Image from "next/image";
import Link from "next/link";
import { ServicesPageSplitShowcase } from "@/features/services/services-page-split-showcase";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionEyebrow } from "./about-section-heading";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";
const PANEL_TEAL = "#0a3344";
const PANEL_SERVICES_NAVY = "#001732";
type AboutPageServicesProps = {
  /** Services page: sharp showcase corners; About keeps rounded reference. */
  squareShowcaseImage?: boolean;
};

export function AboutPageServices({ squareShowcaseImage = false }: AboutPageServicesProps) {
  const { services } = ABOUT_PAGE_COPY;
  const showcaseFrameClass = squareShowcaseImage
    ? "relative aspect-[16/10] max-h-[21rem] w-full overflow-hidden rounded-none shadow-[0_32px_80px_-36px_rgba(7,22,48,0.55)] sm:max-h-[18.75rem] sm:aspect-[16/11] lg:max-h-[27.25rem] lg:aspect-[4/3]"
    : "relative aspect-[5/4] overflow-hidden rounded-[1.25rem] shadow-[0_32px_80px_-36px_rgba(7,22,48,0.55)] sm:aspect-[16/11] sm:rounded-[1.5rem] lg:aspect-[4/3] lg:rounded-[1.65rem]";
  const sectionMinHeightClass = squareShowcaseImage
    ? "relative lg:min-h-[min(29.25rem,80vh)]"
    : "relative lg:min-h-[min(30rem,82vh)]";
  const textColumnMinHeightClass = squareShowcaseImage
    ? "flex flex-col justify-center lg:min-h-[min(27.25rem,75vh)] lg:py-6 lg:pr-4 xl:pr-8"
    : "flex flex-col justify-center lg:min-h-[min(28rem,76vh)] lg:py-6 lg:pr-4 xl:pr-8";
  const gridPaddingClass = squareShowcaseImage
    ? "grid items-center gap-6 pt-5 pb-[3.25rem] sm:gap-7 sm:pt-6 sm:pb-16 lg:grid-cols-12 lg:gap-5 lg:pt-7 lg:pb-[5.7rem] xl:gap-6 xl:pt-8"
    : "grid items-center gap-10 py-14 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:gap-6 lg:py-20 xl:gap-8";
  const imageColumnClass = squareShowcaseImage
    ? "relative z-10 lg:col-span-7 lg:col-start-6 lg:pl-6 xl:pl-10"
    : "relative z-10 lg:col-span-7 lg:-ml-6 lg:col-start-6 xl:-ml-8";
  const leftPanelColor = squareShowcaseImage ? PANEL_SERVICES_NAVY : PANEL_TEAL;
  const leftPanelGradientClass = squareShowcaseImage
    ? "absolute inset-0 bg-[linear-gradient(145deg,rgba(1,194,253,0.1)_0%,transparent_45%),linear-gradient(220deg,rgba(1,54,233,0.16)_0%,transparent_55%)]"
    : "absolute inset-0 bg-[linear-gradient(145deg,rgba(1,194,253,0.12)_0%,transparent_45%),linear-gradient(220deg,rgba(1,54,233,0.18)_0%,transparent_55%)]";
  const rightPanelClass = squareShowcaseImage
    ? "absolute inset-y-0 right-0 hidden w-[52%] bg-white lg:block"
    : "absolute inset-y-0 right-0 hidden w-[52%] bg-[#f0f2f5] lg:block";

  return (
    <section
      className="relative overflow-x-clip"
      aria-labelledby="about-services-heading"
    >
      <div className={sectionMinHeightClass}>
        <div className={rightPanelClass} aria-hidden />
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[58%] xl:w-[56%]"
          style={{ backgroundColor: leftPanelColor }}
          aria-hidden
        >
          <div className={leftPanelGradientClass} aria-hidden />
        </div>

        {squareShowcaseImage ? (
          <div className={PAGE_GUTTER}>
            <ServicesPageSplitShowcase
              eyebrow={services.eyebrow}
              gridPaddingClass={gridPaddingClass}
              textColumnMinHeightClass={textColumnMinHeightClass}
              imageColumnClass={imageColumnClass}
              showcaseFrameClass={showcaseFrameClass}
            />
          </div>
        ) : (
          <div className={`relative z-10 ${PAGE_GUTTER}`}>
            <div className={gridPaddingClass}>
              <div className="lg:col-span-5 xl:col-span-5">
                <div className={textColumnMinHeightClass}>
                  <AboutSectionEyebrow className="text-[#3dd4ff]">{services.eyebrow}</AboutSectionEyebrow>
                  <h2
                    id="about-services-heading"
                    className="mt-4 font-display text-[1.85rem] font-bold leading-[1.18] tracking-tight text-white sm:text-[2.15rem] lg:text-[2.35rem] xl:text-[2.55rem]"
                  >
                    <span className="text-[#3dd4ff]">{services.headlineAccent}</span>{" "}
                    <span className="text-white/95">{services.headlineRest}</span>
                  </h2>
                  <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-[0.9375rem] lg:max-w-md xl:max-w-lg xl:text-base">
                    {services.description}
                  </p>
                  <Link
                    href={services.cta.href}
                    className="mt-8 inline-flex w-fit items-center gap-2.5 rounded-sm bg-[#E89E25] px-6 py-3 text-sm font-semibold text-[#1c1c1c] transition hover:bg-[#f0aa2e] sm:mt-9"
                  >
                    {services.cta.label}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>

              <div className={imageColumnClass}>
                <div className="relative w-full">
                  <div className={showcaseFrameClass}>
                    <Image
                      src={services.showcase.src}
                      alt={services.showcase.alt}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                    />
                  </div>

                  <Link
                    href={services.mediaCta.href}
                    className="group absolute bottom-4 right-4 z-20 flex max-w-[min(100%,17rem)] items-center gap-0 overflow-hidden rounded-lg bg-white shadow-[0_16px_48px_-20px_rgba(7,22,48,0.45)] transition hover:shadow-[0_20px_56px_-18px_rgba(0,136,252,0.35)] sm:bottom-6 sm:right-6"
                  >
                    <span className="px-4 py-3.5 font-display text-sm font-semibold text-ax-navy sm:px-5 sm:text-[0.9375rem]">
                      {services.mediaCta.label}
                    </span>
                    <span
                      className="flex h-full min-h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center bg-[#E89E25] text-white sm:min-h-[3.5rem] sm:w-[3.5rem]"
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
        )}
      </div>
    </section>
  );
}