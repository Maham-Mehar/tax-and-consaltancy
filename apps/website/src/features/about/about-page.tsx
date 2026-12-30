import { FaqSection } from "@/features/home/sections/faq-section";
import { AboutPageBanner } from "./about-page-banner";
import ChooseQubitars from "./about-page-choose";
import { ABOUT_PAGE_COPY } from "./about-page-content";
import { AboutPageIntro } from "./about-page-intro";
import { AboutPageMission } from "./about-page-mission";
import { AboutPageServices } from "./about-page-services";
import { AboutPageVision } from "./about-page-vision";

export function AboutPage() {
  return (
    <div className="bg-white">
      <AboutPageBanner />
      <AboutPageIntro />
      <AboutPageServices />
      <ChooseQubitars />
      <AboutPageMission />
      <AboutPageVision />
      <FaqSection copy={ABOUT_PAGE_COPY.faq.copy} items={ABOUT_PAGE_COPY.faq.items} />
    </div>
  );
}