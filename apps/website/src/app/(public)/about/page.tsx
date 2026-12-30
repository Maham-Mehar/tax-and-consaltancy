import { MarketingShell } from "@/components/layouts/marketing-shell";
import { AboutPage } from "@/features/about/about-page";
import { ABOUT_PAGE_METADATA } from "@/features/about/about-page-content";

export const metadata = ABOUT_PAGE_METADATA;

export default function AboutRoutePage() {
  return (
    <MarketingShell>
      <AboutPage />
    </MarketingShell>
  );
}