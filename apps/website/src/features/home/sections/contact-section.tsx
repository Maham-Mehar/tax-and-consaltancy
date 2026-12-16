import { Suspense } from "react";
import { PrimaryButton, SecondaryButton } from "@/components/design-system/buttons";
import { Reveal } from "@/components/design-system/reveal";
import { CONTACT_COPY } from "../data/homepage-content";
import { ContactEnquiryForm } from "./contact-enquiry-form";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-ax-bg-secondary py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="ax-container">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2
              id="contact-heading"
              className="font-display text-3xl font-semibold text-ax-navy md:text-4xl"
            >
              {CONTACT_COPY.h2}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ax-text-muted">
              {CONTACT_COPY.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="#contact-form">{CONTACT_COPY.primaryCta}</PrimaryButton>
              <SecondaryButton href="#contact-form">{CONTACT_COPY.secondaryCta}</SecondaryButton>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div id="contact-form" className="ax-card rounded-2xl p-6 md:p-9">
              <Suspense fallback={null}>
                <ContactEnquiryForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}