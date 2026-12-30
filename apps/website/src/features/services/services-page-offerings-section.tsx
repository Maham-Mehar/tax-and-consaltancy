import { OutlineArrowLink } from "@/components/design-system/buttons";
import { SERVICES_PAGE_COPY } from "./services-page-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";
const BRAND_BLUE = "#081A99";
type OfferingId = (typeof SERVICES_PAGE_COPY.offerings.cards)[number]["id"];
type BannerCardId = (typeof SERVICES_PAGE_COPY.offerings.showcase.featureCards)[number]["id"];

function OfferingIcon({ id }: { id: OfferingId }) {
  const stroke = BRAND_BLUE;
  const icon = "h-10 w-10 sm:h-11 sm:w-11";
  switch (id) {
    case "professional":
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3l2.2 4.5 4.9.7-3.55 3.5.85 4.95L12 14.8l-4.4 2.35.85-4.95L4.9 8.2l4.9-.7L12 3z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "communication":
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M7 9h10a2 2 0 0 1 2 2v5l-3.5-2.5H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M8 12.5h6" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "tailored":
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="8" r="3.25" stroke={stroke} strokeWidth="1.5" />
          <path
            d="M6.5 19c.9-2.8 3.1-4.5 5.5-4.5s4.6 1.7 5.5 4.5"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M9 12l2 2 4-4"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 3a9 9 0 1 0 9 9" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

function BannerIcon({ id }: { id: BannerCardId }) {
  const icon = "h-6 w-6 sm:h-[1.65rem] sm:w-[1.65rem]";
  const stroke = "white";
  switch (id) {
    case "professional":
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M16 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2ZM8 11c1.1 0 2-.9 2-2S9.1 7 8 7s-2 .9-2 2 .9 2 2 2ZM8 13c-1.7 0-5 1-5 3v1h10v-1c0-2-3.3-3-5-3ZM16 13c-.3 0-.7 0-1.05.07 1.16.36 2.05 1.05 2.05 1.93v1H23v-1c0-2-3.3-3-5-3Z"
            fill={stroke}
            fillOpacity="0.95"
          />
        </svg>
      );
    case "communication":
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 20l-1.5-1.5C6.5 14.5 4 12.2 4 9a4 4 0 0 1 7.3-2.2A4 4 0 0 1 20 9c0 3.2-2.5 5.5-6.5 9.5L12 20Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailored":
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 7l8-3 8 3v10l-8 3-8-3V7Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12 4v16M4 7l8 3 8-3" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg className={icon} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 19V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M8 9h8M8 13h5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}

function BannerWireframeDecor({ side }: { side: "left" | "right" }) {
  const flip = side === "right" ? "scale-x-[-1]" : "";
  return (
    <div
      className={`pointer-events-none absolute top-0 bottom-0 w-[min(42%,14rem)] opacity-[0.22] ${side === "left" ? "left-0" : "right-0"} ${flip}`}
      aria-hidden
    >
      <svg viewBox="0 0 200 320" className="h-full w-full" fill="none" preserveAspectRatio="xMinYMid slice">
        <circle cx="28" cy="40" r="2" fill="white" fillOpacity="0.5" />
        <circle cx="44" cy="56" r="2" fill="white" fillOpacity="0.35" />
        <circle cx="20" cy="72" r="1.5" fill="white" fillOpacity="0.4" />
        <rect x="56" y="28" width="48" height="32" rx="4" stroke="white" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M64 40h32M64 48h20" stroke="white" strokeOpacity="0.25" strokeWidth="1" strokeLinecap="round" />
        <rect x="24" y="120" width="70" height="44" rx="4" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
        <path d="M32 132h54M32 144h36" stroke="white" strokeOpacity="0.22" strokeWidth="1" strokeLinecap="round" />
        <circle cx="100" cy="200" r="22" stroke="white" strokeOpacity="0.28" strokeWidth="1" />
        <path d="M88 200h24M100 188v24" stroke="white" strokeOpacity="0.22" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function ShowcaseFeatureCard({
  id,
  title,
  description,
}: {
  id: BannerCardId;
  title: string;
  description: string;
}) {
  return (
    <div className="flex h-full w-full min-h-[7rem] gap-3 rounded-lg border border-[#4d7cff]/40 bg-[#001533]/50 p-3.5 sm:min-h-[7.25rem] sm:gap-3.5 sm:p-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full bg-[linear-gradient(145deg,#2a6bff_0%,#001A41_55%,#000d28_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] sm:h-12 sm:w-12">
        <BannerIcon id={id} />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <h4 className="font-display text-sm font-bold leading-snug text-white sm:text-[0.9375rem]">{title}</h4>
        <p className="mt-1 text-[0.6875rem] leading-snug text-white/65 sm:text-xs">{description}</p>
      </div>
    </div>
  );
}

export function ServicesPageOfferingsSection() {
  const { offerings } = SERVICES_PAGE_COPY;
  const { showcase } = offerings;

  return (
    <section
      className="bg-white pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12"
      aria-labelledby={offerings.sectionHeadingId}
    >
      <div className={PAGE_GUTTER}>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id={offerings.sectionHeadingId}
            className="font-display text-[1.65rem] font-bold leading-tight text-[#1e3d6b] sm:text-[2rem] lg:text-[2.25rem]"
          >
            {offerings.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-snug text-[#7a8799] sm:text-base">
            {offerings.subheadline}
          </p>
        </div>

        <ul className="mx-auto mt-9 grid max-w-[72rem] gap-10 sm:mt-10 sm:grid-cols-2 sm:gap-x-8 lg:mt-11 lg:grid-cols-4 lg:gap-6">
          {offerings.cards.map((card) => (
            <li key={card.id} className="flex flex-col items-center text-center">
              <span className="inline-flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-[#e2e8f0] bg-white sm:h-20 sm:w-20">
                <OfferingIcon id={card.id} />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-[#1a2f4a] sm:text-[1.0625rem]">
                {card.title}
              </h3>
              <p className="mt-2 max-w-[14rem] text-sm leading-snug text-[#8b98a8]">{card.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="relative mt-14 w-full overflow-hidden sm:mt-16 lg:mt-20"
        style={{ backgroundColor: offerings.bannerBackgroundColor }}
      >
        <BannerWireframeDecor side="left" />
        <BannerWireframeDecor side="right" />

        <div className="relative z-10 mx-auto grid max-w-[90rem] gap-10 px-4 py-12 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12 lg:px-18 lg:py-[4.75rem] xl:py-20">
          <div className="lg:max-w-md">
            <h3 className="font-display text-[1.85rem] font-bold leading-[1.15] text-white sm:text-[2.15rem] lg:text-[2.35rem]">
              {showcase.headlineLines.map((line, index) => (
                <span key={line} className={index > 0 ? "block" : undefined}>
                  {line}
                </span>
              ))}
            </h3>
            <span className="mt-6 block h-[3px] w-11 rounded-full bg-[#3d8bff]" aria-hidden />
            <OutlineArrowLink href={showcase.cta.href} className="mt-8 sm:mt-9">
              {showcase.cta.label}
            </OutlineArrowLink>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 sm:auto-rows-fr sm:gap-3.5">
            {showcase.featureCards.map((card) => (
              <li key={card.id} className="flex h-full">
                <ShowcaseFeatureCard id={card.id} title={card.title} description={card.description} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}