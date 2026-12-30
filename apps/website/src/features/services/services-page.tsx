import { AboutPageExperienceSection } from "@/features/about/about-page-experience-section";
import { AboutPageServices } from "@/features/about/about-page-services";
import { FaqSection } from "@/features/home/sections/faq-section";
import { SERVICES_PAGE_COPY } from "./services-page-content";
import { ServicesPageHero } from "./services-page-hero";
import { ServicesPageOfferingsSection } from "./services-page-offerings-section";

export function ServicesPage() {
  return (
    <div className="bg-white">
      <ServicesPageHero />
      <AboutPageExperienceSection copy={SERVICES_PAGE_COPY.experience} />
      <AboutPageServices squareShowcaseImage />
      <ServicesPageOfferingsSection />
      <FaqSection topSpacing="tight" copy={SERVICES_PAGE_COPY.faq.copy} items={SERVICES_PAGE_COPY.faq.items} />
    </div>
  );
}