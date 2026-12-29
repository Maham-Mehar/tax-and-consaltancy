import { AboutPageBanner } from "./about-page-banner";
import { AboutPageExperienceSection } from "./about-page-experience-section";
import { AboutPageIntro } from "./about-page-intro";
import { AboutPageMission } from "./about-page-mission";
import { AboutPageServices } from "./about-page-services";
import { AboutPageTrust } from "./about-page-trust";
import { AboutPageVision } from "./about-page-vision";
import { FaqSection } from "@/features/home/sections/faq-section";

export function AboutPage() {
  return (
    <div className="bg-white">
      <AboutPageBanner />
      <AboutPageExperienceSection />
      <AboutPageIntro />
      <AboutPageServices />
      <AboutPageMission />
      <AboutPageVision />
      <AboutPageTrust />
      <FaqSection />
    </div>
  );
}