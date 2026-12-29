import { Suspense } from "react";
import { CONTACT_COPY } from "../data/homepage-content";
import { ContactEnquiryForm } from "./contact-enquiry-form";

const PAGE_GUTTER = "mx-4 sm:mx-8 lg:mx-18";

export function ContactSection() {
  return (
    <section
      id="book-a-consultation"
      className="relative scroll-mt-24 overflow-hidden border-t border-ax-border/60 bg-[linear-gradient(165deg,#f7fafd_0%,#ffffff_42%,#f3f8fc_100%)] py-14 lg:py-20"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#0088fc]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#0136e9]/8 blur-3xl"
        aria-hidden
      />

      <div className={`${PAGE_GUTTER} relative`}>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="lg:pt-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ax-accent sm:text-xs">
              {CONTACT_COPY.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-ax-navy md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              {CONTACT_COPY.h2}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ax-text-muted md:text-lg">
              {CONTACT_COPY.body}
            </p>

            <ul className="mt-6 max-w-md space-y-2.5">
              {CONTACT_COPY.highlights.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-snug text-ax-navy">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0088fc]"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div id="contact-form" className="w-full lg:max-w-xl lg:justify-self-end">
            <div className="overflow-hidden rounded-[1.25rem] border border-white/90 bg-[linear-gradient(135deg,rgba(255,255,255,0.97)_0%,rgba(248,252,255,0.92)_100%)] p-6 shadow-[0_20px_46px_-30px_rgba(15,40,80,0.26)] backdrop-blur-sm sm:p-7">
              <Suspense fallback={null}>
                <ContactEnquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}