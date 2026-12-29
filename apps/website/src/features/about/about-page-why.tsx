import Image from "next/image";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionHeader } from "./about-section-heading";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

function WhyCardIcon() {
  return (
    <span
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0088fc]/12 text-[#0088fc]"
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.65}>
        <path
          d="M12 3l2.2 4.5 4.9.7-3.55 3.5.85 4.95L12 14.8l-4.4 2.35.85-4.95L4.9 8.2l4.9-.7L12 3z"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function AboutPageWhy() {
  const { why } = ABOUT_PAGE_COPY;

  return (
    <section className={`${PAGE_GUTTER} pb-16 sm:pb-20 lg:pb-24`} aria-labelledby="about-page-why-heading">
      <div className="rounded-[1.75rem] bg-[#f2f5f8] px-5 py-10 sm:rounded-[2rem] sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            <AboutSectionHeader
              id="about-page-why-heading"
              eyebrow={why.eyebrow}
              title={why.headline}
              titleClassName="max-w-lg"
            />

            <div className="relative mt-8 aspect-[4/3] max-w-xl overflow-hidden rounded-2xl shadow-[0_24px_60px_-32px_rgba(12,45,90,0.35)] sm:mt-10">
              <Image
                src="/images/accutax-about-consultation.jpg"
                alt={why.imageAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
              <div className="absolute inset-0 bg-ax-navy/20" aria-hidden />
              <button
                type="button"
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#0088fc] shadow-lg transition hover:scale-105"
                aria-label="Play introduction video"
              >
                <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden>
                  <path d="M8 5v14l11-7L8 5z" />
                </svg>
              </button>
            </div>
          </div>

          <ul className="flex flex-col gap-4 sm:gap-5 lg:pt-6">
            {why.cards.map((card) => (
              <li
                key={card.title}
                className="flex gap-4 rounded-2xl border border-white/80 bg-white p-5 shadow-[0_16px_40px_-28px_rgba(15,29,51,0.28)] sm:gap-5 sm:p-6"
              >
                <WhyCardIcon />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-ax-navy sm:text-[1.0625rem]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a6d85]">{card.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}