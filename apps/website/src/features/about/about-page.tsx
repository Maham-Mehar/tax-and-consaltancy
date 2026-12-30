import { AboutPageBanner } from "./about-page-banner";
import { AboutPageIntro } from "./about-page-intro";
import { AboutPageMission } from "./about-page-mission";
import { AboutPageServices } from "./about-page-services";
import ChooseQubitars from "./about-page-choose";
import { AboutPageVision } from "./about-page-vision";
import { FaqSection } from "@/features/home/sections/faq-section";

export function AboutPage() {
  return (
    <div className="bg-white">
      <AboutPageBanner />
      <AboutPageIntro />
      <AboutPageServices />
      <ChooseQubitars />
      <AboutPageMission />
      <AboutPageVision />
     
      <FaqSection />
    </div>
  );
}