import type { Metadata } from "next";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { AboutPage } from "@/features/about/about-page";

export const metadata: Metadata = {
  title: "About Us | AccuTax",
  description:
    "Learn how AccuTax supports business owners in Pakistan with tax, accounting, registrations and organised business advisory.",
};

export default function AboutRoutePage() {
  return (
    <MarketingShell>
      <AboutPage />
    </MarketingShell>
  );
}