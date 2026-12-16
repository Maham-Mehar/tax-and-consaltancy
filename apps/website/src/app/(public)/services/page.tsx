import { MarketingPage } from "@/components/layouts/marketing-page";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { ServiceList } from "@/features/service-catalog/service-list";

export default function ServicesPage() {
  return (
    <MarketingShell>
      <MarketingPage title="Services">
        <ServiceList />
      </MarketingPage>
    </MarketingShell>
  );
}