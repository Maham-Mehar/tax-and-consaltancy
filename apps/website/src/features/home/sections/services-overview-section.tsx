import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/design-system/reveal";
import { ServiceIcon } from "../components/service-icon";
import { HERO_COPY, HOMEPAGE_SERVICES, SERVICES_SECTION_COPY } from "../data/homepage-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

type Service = (typeof HOMEPAGE_SERVICES)[number];

function serviceHref(service: Service) {
  if (service.href.startsWith("/services")) return service.href;
  const q = encodeURIComponent(service.contactService);
  return `/?service=${q}#contact`;
}

/** Centred service block: icon, title, description, link; a divider under each except the last. */
function ServiceItem({ service, last }: { service: Service; last: boolean }) {
  return (
    <li className={`group flex flex-col items-center px-2 py-9 text-center ${last ? "" : "border-b-2 border-ax-border"}`}>
      <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#01c2fd1a,#0136e91a)] text-[#0088fc] ring-1 ring-[#0088fc]/15 transition group-hover:bg-[linear-gradient(135deg,#01c2fd,#0136e9)] group-hover:text-white [&_svg]:h-7 [&_svg]:w-7">
        <ServiceIcon id={service.id} />
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold text-ax-navy md:text-[1.35rem]">{service.title}</h3>
      <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ax-text-muted">{service.description}</p>
      <Link
        href={serviceHref(service)}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0088fc] transition group-hover:gap-3 hover:text-[#0136e9]"
      >
        {service.cta}
        <span aria-hidden>→</span>
      </Link>
    </li>
  );
}

export function ServicesOverviewSection() {
  const left = HOMEPAGE_SERVICES.slice(0, 3);
  const right = HOMEPAGE_SERVICES.slice(3);

  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-ax-surface pt-4 pb-13"
      aria-labelledby="services-heading"
    >
      <div className={PAGE_GUTTER}>
        <Reveal className="max-w-3xl text-left">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0088fc] sm:text-[0.8125rem]">
            Our Services
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-display text-[2rem] font-bold tracking-tight text-ax-navy sm:text-3xl md:text-[2.75rem] md:leading-tight"
          >
            {SERVICES_SECTION_COPY.h2}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ax-text-muted">
            {SERVICES_SECTION_COPY.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-x-10 lg:mt-2 lg:grid-cols-[1fr_minmax(0,0.95fr)_1fr] lg:items-center max-w-7xl mx-auto">
          <Reveal>
            <ul>
              {left.map((s, i) => (
                <ServiceItem key={s.id} service={s} last={i === left.length - 1} />
              ))}
            </ul>
          </Reveal>

          {/* centre visual */}
          <Reveal delay={0.08} className="order-first mb-10 lg:order-none lg:mb-0">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-none">
              <div
                className="absolute -inset-4 rounded-[32px] bg-[linear-gradient(160deg,#01c2fd33,#0136e933)] blur-2xl"
                aria-hidden
              />
              <div className="relative h-full overflow-hidden rounded-[28px] ring-1 ring-ax-border">
                <Image
                  src="/images/accutax-about-consultation.jpg"
                  alt="An Accutax consultant reviewing documents with a client"
                  fill
                  sizes="(max-width: 1024px) 384px, 30vw"
                  className="object-cover object-[30%_50%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0d56]/70 to-transparent" aria-hidden />
                <p className="absolute inset-x-6 bottom-6 font-display text-lg font-semibold leading-snug text-white">
                  {HERO_COPY.supportingLine}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <ul>
              {right.map((s, i) => (
                <ServiceItem key={s.id} service={s} last={i === right.length - 1} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
