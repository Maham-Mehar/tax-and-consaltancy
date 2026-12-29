import { SecondaryArrowLink } from "@/components/design-system/buttons";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import {
  AboutSectionHeader,
  AboutSplitColumnIntro,
} from "./about-section-heading";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";
const BRAND_GRADIENT = "bg-[linear-gradient(135deg,#01c2fd_0%,#0088fc_48%,#0136e9_100%)]";

type VisionIconId = (typeof ABOUT_PAGE_COPY.vision.cards)[number]["icon"];

function VisionIcon({ id }: { id: VisionIconId }) {
  const cls = "h-8 w-8";
  switch (id) {
    case "clarity":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3a7 7 0 0 1 7 7c0 2.8-1.6 5.2-4 6.4V18a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1.6A7 7 0 0 1 5 10a7 7 0 0 1 7-7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9 21h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "transparency":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 4 20 8v8l-8 4-8-4V8l8-4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 12 20 8M12 12v8M12 12 4 8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "excellence":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 14l-1 7 5-3 5 3-1-7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "partnership":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M7 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4 20v-1a4 4 0 0 1 4-4h0M16 15h0a4 4 0 0 1 4 4v1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M9 14.5h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function VisionGridCard({
  featured,
  title,
  description,
  icon,
}: {
  featured: boolean;
  title: string;
  description: string;
  icon: VisionIconId;
}) {
  return (
    <article
      className={`flex h-full flex-col items-center rounded-2xl px-5 py-5 text-center sm:px-6 sm:py-6 ${
        featured
          ? `${BRAND_GRADIENT} text-white shadow-[0_22px_52px_-26px_rgba(1,54,233,0.5)]`
          : "bg-white text-ax-navy shadow-[0_18px_44px_-30px_rgba(15,29,51,0.14)]"
      }`}
    >
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full sm:h-12 sm:w-12 ${
          featured ? "bg-white/15 text-white" : "bg-[#eef6fc] text-[#0088fc]"
        }`}
      >
        <VisionIcon id={icon} />
      </span>
      <h3 className="mt-3 font-display text-base font-bold sm:text-[1.05rem]">{title}</h3>
      <p
        className={`mt-2 max-w-[15rem] text-sm leading-snug sm:max-w-[16rem] ${
          featured ? "text-white/92" : "text-[#5a6d85]"
        }`}
      >
        {description}
      </p>
    </article>
  );
}

export function AboutPageVision() {
  const { vision } = ABOUT_PAGE_COPY;

  return (
    <section
      className="bg-[#f6f9fc] py-14 sm:py-16 lg:py-20"
      aria-labelledby="about-page-vision-heading"
    >
      <div className={`${PAGE_GUTTER} grid items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12`}>
        <div className="lg:col-span-5">
          <AboutSectionHeader
            id="about-page-vision-heading"
            eyebrow={vision.eyebrow}
            title={vision.headline}
          />
          <AboutSplitColumnIntro className="max-w-md">{vision.description}</AboutSplitColumnIntro>
          <SecondaryArrowLink href={vision.cta.href} className="mt-8 sm:mt-9">
            {vision.cta.label}
          </SecondaryArrowLink>
        </div>

        <ul className="grid w-full max-w-[39rem] grid-cols-2 gap-6 sm:gap-7 lg:col-span-7 lg:ml-auto lg:gap-8">
          {vision.cards.map((card, index) => {
            const row = Math.floor(index / 2);
            const col = index % 2;
            const featured = (row + col) % 2 === 0;
            return (
              <li key={card.title} className="min-h-[9.25rem] sm:min-h-[9.75rem]">
                <VisionGridCard
                  featured={featured}
                  title={card.title}
                  description={card.description}
                  icon={card.icon}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}