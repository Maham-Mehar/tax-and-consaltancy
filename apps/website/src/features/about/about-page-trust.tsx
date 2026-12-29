import Image from "next/image";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutSectionHeader } from "./about-section-heading";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

export function AboutPageTrust() {
  const { trust } = ABOUT_PAGE_COPY;
  const [s1, s2, s3, s4] = trust.stats;

  return (
    <section className="relative mb-10 overflow-hidden sm:mb-12 lg:mb-16" aria-labelledby="about-trust-heading">
      <div className="absolute inset-0">
        <Image src={trust.bgImage} alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[#071630]/88" aria-hidden />
      </div>

      <div className={`relative z-10 ${PAGE_GUTTER} py-12 sm:py-14 lg:py-16`}>
        <div className="mx-auto max-w-3xl text-center">
          <AboutSectionHeader
            id="about-trust-heading"
            align="center"
            eyebrow={trust.eyebrow}
            title={trust.headline}
            eyebrowClassName="text-[#3dd4ff]"
            titleClassName="!text-white"
          />
          <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-[0.9375rem]">{trust.description}</p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <div className="grid gap-4 sm:grid-cols-2">
            {[s1, s2, s3, s4].map((stat) => (
              <div
                key={stat.title}
                className="flex items-center gap-4 rounded-xl border border-white/12 bg-[#0f1f36]/75 p-5 backdrop-blur-sm sm:gap-5 sm:p-6"
              >
                <div className="min-w-[4.5rem] border-r border-[#0088fc]/35 pr-4 text-center sm:min-w-[5rem] sm:pr-5">
                  <p className="font-display text-2xl font-bold text-white sm:text-[1.75rem]">{stat.value}</p>
                  <p className="mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-wide text-[#3dd4ff] sm:text-[0.6875rem]">
                    {stat.title}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-white/80">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}