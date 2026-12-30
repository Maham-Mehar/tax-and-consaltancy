import { MarketingShell } from "@/components/layouts/marketing-shell";
import { SERVICES_PAGE_METADATA } from "@/features/services/services-page-content";
import { ServicesPage } from "@/features/services/services-page";

export const metadata = SERVICES_PAGE_METADATA;

export default function ServicesRoutePage() {
  return (
    <MarketingShell>
      <ServicesPage />
    </MarketingShell>
  );
}