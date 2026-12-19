import Link from "next/link";
import { Reveal } from "@/components/design-system/reveal";
import { TaxCalculatorIcon } from "../components/tax-calculator-icon";
import { TAX_CALCULATORS, TAX_CALCULATORS_COPY } from "../data/homepage-content";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

/** Inset cross dividers — segments don’t meet each other or the outer edge (reference). */
function CalculatorGridDividers() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <span className="absolute top-[12%] left-1/2 h-[34%] w-px -translate-x-1/2 bg-white/35" />
      <span className="absolute bottom-[12%] left-1/2 h-[34%] w-px -translate-x-1/2 bg-white/35" />
      <span className="absolute top-1/2 left-[8%] h-px w-[34%] -translate-y-1/2 bg-white/35 sm:left-[10%]" />
      <span className="absolute top-1/2 right-[8%] h-px w-[34%] -translate-y-1/2 bg-white/35 sm:right-[10%]" />
    </div>
  );
}

export function TaxCalculatorsSection() {
  return (
    <section
      id="tax-calculators"
      className="relative scroll-mt-24 overflow-hidden"
      aria-labelledby="tax-calculators-heading"
    >
      {/* Native img — serves full-res PNG from /public (no Next.js resize/compress). */}
      <img
        src="/images/bannerbg.png"
        alt=""
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className={`${PAGE_GUTTER} relative py-9 md:py-10 lg:py-9`}>
        <div className="max-w-2xl">
          <Reveal>
            <h2
              id="tax-calculators-heading"
              className="font-display text-[44px] font-semibold leading-tight text-white"
            >
              {TAX_CALCULATORS_COPY.h2}
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative mt-5 sm:mt-6">
              <CalculatorGridDividers />
              <ul className="relative grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-8 sm:gap-y-6">
                {TAX_CALCULATORS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="group flex min-h-[8.75rem] flex-col items-center justify-center px-3 py-3 text-center sm:min-h-[9.5rem] sm:px-4 sm:py-6"
                    >
                      <span className="text-white transition-colors duration-200 group-hover:text-[#5fd4ff]">
                        <TaxCalculatorIcon id={item.id} />
                      </span>
                      <span className="mt-3 text-sm font-semibold leading-snug text-white transition-colors duration-200 group-hover:text-[#5fd4ff] sm:text-[0.95rem]">
                        {item.title}
                      </span>
                      <span className="mt-2 max-w-[14rem] text-xs leading-relaxed text-white/75 transition-colors duration-200 group-hover:text-[#b8e4ff]">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}