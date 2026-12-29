import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionHeader } from "./about-section-heading";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

function FocusCard({ children }: { children: string }) {
  return (
    <li className="rounded-xl border border-[#e2e8f0] bg-white px-4 py-3.5 text-sm font-medium text-[#334155] shadow-[0_10px_30px_-24px_rgba(15,29,51,0.35)] sm:px-5 sm:py-4 sm:text-[0.9375rem]">
      <span className="flex items-start gap-2.5">
        <span className="mt-0.5 inline-flex shrink-0 text-[#0088fc]" aria-hidden>
          <svg viewBox="0 0 12 12" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path d="M2.5 6l2 2 5.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {children}
      </span>
    </li>
  );
}

export function AboutPageIntro() {
  const { intro } = ABOUT_PAGE_COPY;

  return (
    <section
      className="bg-[#f6f9fc] py-12 sm:py-14 lg:py-16"
      aria-labelledby="about-page-intro-heading"
    >
      <div className={PAGE_GUTTER}>
        <AboutSectionHeader
          id="about-page-intro-heading"
          eyebrow={intro.eyebrow}
          title={intro.headline}
        />
        <ul className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {intro.keyAreas.map((item) => (
            <FocusCard key={item}>{item}</FocusCard>
          ))}
        </ul>
      </div>
    </section>
  );
}