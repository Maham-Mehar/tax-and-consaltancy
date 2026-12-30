import { ServicesPageSplitShowcase } from "@/features/services/services-page-split-showcase";
import { SERVICES_PAGE_COPY } from "@/features/services/services-page-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";
const showcaseFrameClass =
  "relative aspect-[16/10] max-h-[21rem] w-full overflow-hidden rounded-none shadow-[0_32px_80px_-36px_rgba(7,22,48,0.55)] sm:max-h-[18.75rem] sm:aspect-[16/11] lg:max-h-[27.25rem] lg:aspect-[4/3]";
const gridPaddingClass =
  "grid items-center gap-6 pt-5 pb-[3.25rem] sm:gap-7 sm:pt-6 sm:pb-16 lg:grid-cols-12 lg:gap-5 lg:pt-7 lg:pb-[5.7rem] xl:gap-6 xl:pt-8";
const textColumnMinHeightClass =
  "flex flex-col justify-center lg:min-h-[min(27.25rem,75vh)] lg:py-6 lg:pr-4 xl:pr-8";
const imageColumnClass = "relative z-10 lg:col-span-7 lg:col-start-6 lg:pl-6 xl:pl-10";

/** Services page: split navy panel + rotating showcase. */
export function AboutPageServicesSplit() {
  return (
    <section
      className="relative overflow-x-clip"
      aria-labelledby={SERVICES_PAGE_COPY.splitBlock.sectionHeadingId}
    >
      <div className="relative lg:min-h-[min(29.25rem,80vh)]">
        <div className="absolute inset-y-0 right-0 hidden w-[52%] bg-white lg:block" aria-hidden />
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[58%] xl:w-[56%]"
          style={{ backgroundColor: SERVICES_PAGE_COPY.splitBlock.panelBackgroundColor }}
          aria-hidden
        >
          <div
            className="absolute inset-0 bg-[linear-gradient(145deg,rgba(1,194,253,0.1)_0%,transparent_45%),linear-gradient(220deg,rgba(1,54,233,0.16)_0%,transparent_55%)]"
            aria-hidden
          />
        </div>

        <div className={PAGE_GUTTER}>
          <ServicesPageSplitShowcase
            eyebrow={SERVICES_PAGE_COPY.splitBlock.eyebrow}
            gridPaddingClass={gridPaddingClass}
            textColumnMinHeightClass={textColumnMinHeightClass}
            imageColumnClass={imageColumnClass}
            showcaseFrameClass={showcaseFrameClass}
          />
        </div>
      </div>
    </section>
  );
}