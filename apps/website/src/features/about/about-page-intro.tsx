import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionEyebrow, AboutSectionTitle } from "./about-section-heading";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-[#5a6d85] sm:text-[0.9375rem]">
      <span className="mt-0.5 inline-flex shrink-0 text-[#0088fc]" aria-hidden>
        <svg viewBox="0 0 12 12" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2}>
          <path d="M2.5 6l2 2 5.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="leading-relaxed">{children}</span>
    </li>
  );
}

export function AboutPageIntro() {
  const { banner, intro } = ABOUT_PAGE_COPY;

  return (
    <section
      className="bg-white pb-10 pt-6 sm:pb-12 sm:pt-8 lg:pb-14 lg:pt-10"
      aria-labelledby="about-page-intro-heading"
    >
      <div className={PAGE_GUTTER}>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <div>
            <AboutSectionEyebrow>{intro.eyebrow}</AboutSectionEyebrow>
            <AboutSectionTitle id="about-page-intro-heading" className="mt-3 max-w-xl">
              {banner.introLead}
            </AboutSectionTitle>
          </div>

          <div className="max-w-2xl lg:pt-1">
            <p className="text-sm leading-[1.85] text-[#5a6d85] sm:text-[0.9375rem]">{banner.introBody}</p>
            <p className="mt-6 font-display text-base font-bold text-ax-navy sm:mt-7 sm:text-lg">
              {intro.keyAreasTitle}
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3.5">
              {intro.keyAreas.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}