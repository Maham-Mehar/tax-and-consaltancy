import Image from "next/image";
import { GradientArrowLink } from "@/components/design-system/buttons";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import {
  AboutSectionHeader,
  AboutSplitColumnIntro,
} from "./about-section-heading";
const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

function MissionPoint({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-[#3d4f66] sm:text-[0.9375rem]">
      <span className="mt-0.5 inline-flex shrink-0 text-[#0088fc]" aria-hidden>
        <svg viewBox="0 0 12 12" className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" fill="none" stroke="currentColor" strokeWidth={2.2}>
          <path d="M2.5 6l2 2 5.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}

function MissionCircleCollage({
  images,
}: {
  images: readonly { src: string; alt: string }[];
}) {
  const [primary, secondary, tertiary] = images;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] overflow-visible sm:max-w-[26rem] lg:mx-0 lg:max-w-[32rem] xl:max-w-[34rem]">
      <img
        src={ABOUT_PAGE_COPY.mission.collageWorldMap}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[9%] z-0 h-[168%] w-auto max-w-[92%] object-contain object-left opacity-[0.55] sm:h-[185%] sm:max-w-[86%] -top-40 lg:-top-36 lg:h-[142%] lg:max-w-[82%]"
      />

      {tertiary ? (
        <div className="absolute bottom-[22%] left-7 z-10 h-[20%] w-[20%] overflow-hidden rounded-full shadow-[0_20px_50px_-28px_rgba(12,45,90,0.45)] ring-4 ring-white">
          <Image src={tertiary.src} alt={tertiary.alt} fill className="object-cover" sizes="160px" />
        </div>
      ) : null}

      {primary ? (
        <div className="absolute left-[19%] top-[14%] z-20 h-[55%] w-[55%] overflow-hidden rounded-full shadow-[0_28px_70px_-32px_rgba(12,45,90,0.5)] ring-[5px] ring-white">
          <Image src={primary.src} alt={primary.alt} fill className="object-cover" sizes="320px" priority />
        </div>
      ) : null}

      {secondary ? (
        <div className="absolute right-7 top-[9%] z-30 h-[28%] w-[28%] overflow-hidden rounded-full shadow-[0_24px_60px_-30px_rgba(12,45,90,0.45)] ring-4 ring-white">
          <Image src={secondary.src} alt={secondary.alt} fill className="object-cover" sizes="240px" />
        </div>
      ) : null}
    </div>
  );
}

export function AboutPageMission() {
  const { mission } = ABOUT_PAGE_COPY;

  return (
    <section
      className={`${PAGE_GUTTER} pb-10 sm:pb-12 lg:pb-4 pt-5`}
      aria-labelledby="about-page-mission-heading"
    >
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
        <div className="flex justify-center lg:col-span-6 lg:justify-start">
          <MissionCircleCollage images={mission.collage} />
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <AboutSectionHeader
            id="about-page-mission-heading"
            eyebrow={mission.eyebrow}
            title={mission.headline}
          />
          <AboutSplitColumnIntro className="max-w-lg">{mission.description}</AboutSplitColumnIntro>

          <ul className="mt-6 max-w-lg space-y-3.5 sm:mt-7">
            {mission.points.map((point) => (
              <MissionPoint key={point}>{point}</MissionPoint>
            ))}
          </ul>

          <div className="mt-8 sm:mt-9">
            <GradientArrowLink href={mission.cta.href}>{mission.cta.label}</GradientArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}