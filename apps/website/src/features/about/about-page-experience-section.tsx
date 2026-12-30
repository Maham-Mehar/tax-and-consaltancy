import Image from "next/image";
import { AboutSectionTwoLineTitle } from "./about-section-heading";
import { ABOUT_PAGE_COPY, type AboutExperienceSectionCopy } from "./about-page-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

type StoryHighlight = AboutExperienceSectionCopy["highlights"][number];

/** Wave PNG — full-bleed left (outside page gutter); collage photos unchanged. */
function ExperienceWaveDecor({ waveLayerSrc }: { waveLayerSrc: string }) {
  return (
    <div
      className="pointer-events-none absolute top-[14.75rem] left-0 z-0 h-[15.5rem] w-[21rem] sm:top-[15.25rem] sm:h-[16.5rem] sm:w-[23rem] lg:top-[13.75rem] lg:h-[17.5rem] lg:w-[25rem]"
      aria-hidden
    >
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={waveLayerSrc}
          alt=""
          fill
          className="origin-bottom-left scale-[1.14] object-contain object-left-bottom"
          sizes="(max-width: 1024px) 340px, 400px"
        />
      </div>
    </div>
  );
}

function CertificateIcon() {
  return (
    <svg className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="10" y="6" width="28" height="22" rx="2" stroke="#2B59FF" strokeWidth="1.75" />
      <path d="M16 14h16M16 19h12" stroke="#2B59FF" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M14 28v8l10-5 10 5v-8" stroke="#2B59FF" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}

function AwardIcon() {
  return (
    <svg className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="20" r="9" stroke="#2B59FF" strokeWidth="1.75" />
      <path
        d="M24 14l1.4 4.2h4.4l-3.6 2.6 1.4 4.2L24 22.4l-3.6 2.6 1.4-4.2-3.6-2.6h4.4L24 14z"
        stroke="#2B59FF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M12 38c3-5 7.5-7.5 12-7.5s9 2.5 12 7.5M17 38h14"
        stroke="#2B59FF"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HighlightIcon({ id }: { id: StoryHighlight["id"] }) {
  return id === "standards" ? <CertificateIcon /> : <AwardIcon />;
}

const STORY_IMAGE_SIZE =
  "aspect-[10/7.75] w-[62%] max-h-[17rem] overflow-hidden rounded-[10px] sm:max-h-[18rem] sm:rounded-xl lg:max-h-[18rem]";

function StoryCollage({ story }: { story: AboutExperienceSectionCopy }) {
  const { images, badgeValue, badgeLines } = story;

  return (
    <div className="relative mx-auto w-full max-w-[29rem] sm:max-w-[31rem] lg:mx-0 lg:max-w-full xl:max-w-[98%]">
      <div className="relative -ml-3 min-h-[21rem] sm:-ml-4 lg:ml-8">
        <div
          className={`absolute left-2 -top-16 z-10 shadow-[0_18px_45px_-22px_rgba(15,29,51,0.45)] sm:left-4 sm:-top-[4.5rem] lg:left-10 lg:-top-14 ${STORY_IMAGE_SIZE}`}
        >
          <Image
            src={images.primary.src}
            alt={images.primary.alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 52vw, 380px"
            priority
          />
        </div>

        <div
          className={`absolute right-25 top-[40%] z-20 -translate-x-10 shadow-[0_20px_50px_-24px_rgba(15,29,51,0.42)] sm:top-[42%] sm:-translate-x-12 lg:top-[44%] lg:mt-1 lg:-translate-x-14 ${STORY_IMAGE_SIZE}`}
        >
          <Image
            src={images.secondary.src}
            alt={images.secondary.alt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 52vw, 380px"
          />
        </div>

        <div className="absolute right-[16%] top-[26%] z-30 flex w-[8.75rem] flex-col items-center justify-center rounded-[6px] bg-white px-4 py-6 text-center shadow-[0_22px_55px_-20px_rgba(15,29,51,0.4)] sm:top-[28%] sm:w-[9.75rem] sm:px-5 sm:py-7">
          <p className="font-display text-[2.35rem] font-bold leading-none text-[#2B59FF] sm:text-[2.65rem]">
            {badgeValue}
          </p>
          <p className="mt-2.5 font-display text-[0.9375rem] font-bold leading-snug text-[#111827] sm:text-base">
            {badgeLines[0]}
            <br />
            {badgeLines[1]}
          </p>
        </div>
      </div>
    </div>
  );
}

function SignatureMark() {
  return (
    <svg viewBox="0 0 140 52" className="h-11 w-[8.5rem] shrink-0 text-[#111827] sm:h-12 sm:w-36" aria-hidden>
      <path
        d="M6 36C22 12 38 8 58 22s28 12 36-2 22-16 34-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AboutPageExperienceSection({
  copy = ABOUT_PAGE_COPY.story,
}: {
  copy?: AboutExperienceSectionCopy;
}) {
  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <ExperienceWaveDecor waveLayerSrc={copy.waveLayerSrc} />
      <section
        className={`${PAGE_GUTTER} pb-14 pt-2 sm:pb-16 sm:pt-4 lg:pb-20 lg:pt-6`}
        aria-labelledby={copy.sectionHeadingId}
      >
      <div className="relative z-10 grid items-center gap-4 lg:grid-cols-12 lg:gap-0 xl:gap-0">
        <div className="-mt-8 lg:col-span-7 lg:-mt-16 lg:ml-5 lg:pl-2 xl:-mt-[3.1rem] xl:ml-3 xl:pl-4">
          <StoryCollage story={copy} />
        </div>

        <div className="lg:col-span-5 lg:-ml-8 lg:py-4 xl:-ml-10">
          <AboutSectionTwoLineTitle
            id={copy.sectionHeadingId}
            line1={copy.titleLine1}
            line2={copy.titleLine2}
          />
          <p className="mt-6 max-w-xl text-sm leading-[1.9] text-[#6b7280] sm:text-[0.9375rem] lg:mt-7">
            {copy.description}
          </p>

          <ul className="mt-9 space-y-8 sm:mt-10 sm:space-y-9">
            {copy.highlights.map((item) => (
              <li key={item.id} className="flex gap-5">
                <HighlightIcon id={item.id} />
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-display text-base font-bold text-[#111827] sm:text-[1.0625rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b7280]">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex items-center gap-6 sm:mt-14">
            <SignatureMark />
            <span className="h-14 w-px shrink-0 bg-[#d1d5db]" aria-hidden />
            <div>
              <p className="font-display text-base font-bold text-[#111827]">{copy.signature.name}</p>
              <p className="mt-1 text-sm text-[#6b7280]">{copy.signature.role}</p>
            </div>
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}