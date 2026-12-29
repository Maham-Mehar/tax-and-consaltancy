import { AboutPageExperienceSection } from "@/features/about/about-page-experience-section";
import { AboutPageServices } from "@/features/about/about-page-services";
import { FaqSection } from "@/features/home/sections/faq-section";
import { ServicesPageHero } from "./services-page-hero";
import { ServicesPageOfferingsSection } from "./services-page-offerings-section";

export function ServicesPage() {
  return (
    <div className="bg-white">
      <ServicesPageHero />
      <AboutPageExperienceSection />
      <AboutPageServices squareShowcaseImage />
      <ServicesPageOfferingsSection />
      <FaqSection topSpacing="tight" />
    </div>
  );
}