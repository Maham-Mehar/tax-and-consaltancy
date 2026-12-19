import type { Metadata } from "next";
import { HeroSection } from "@/features/home/hero-section";
import { SiteFooter } from "@/features/home/site-footer";
import { SiteHeader } from "@/features/home/site-header";
import { AboutSection } from "@/features/home/sections/about-section";
import { AdvantageBannerSection } from "@/features/home/sections/advantage-banner-section";
import { ContactSection } from "@/features/home/sections/contact-section";
import { FaqSection } from "@/features/home/sections/faq-section";
import { ProcessSection } from "@/features/home/sections/process-section";
import { ServicesOverviewSection } from "@/features/home/sections/services-overview-section";
import { TaxCalculatorsSection } from "@/features/home/sections/tax-calculators-section";
import { ToolsResourcesSection } from "@/features/home/sections/tools-resources-section";

export const metadata: Metadata = {
  title: "Tax & Business Consultancy in Pakistan | Accutax",
  description:
    "Accutax supports businesses and freelancers in Pakistan with tax returns, NTN registration, bookkeeping and business setup. Book a consultation.",
  openGraph: {
    title: "Accutax — Tax & Business Consultancy in Pakistan",
    description:
      "Practical support for tax returns, business registration, bookkeeping and your next business step.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <HeroSection />
      <main className="relative z-10 bg-ax-bg">
        <AboutSection />
        <ServicesOverviewSection />
        <TaxCalculatorsSection />
        <ProcessSection />
        <AdvantageBannerSection />
        <ToolsResourcesSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}