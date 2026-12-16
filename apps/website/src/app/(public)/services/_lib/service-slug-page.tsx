import { notFound } from "next/navigation";
import { MarketingPage } from "@/components/layouts/marketing-page";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { ServiceDetail } from "@/features/services/service-detail";
import { getServiceBySlug, type ServiceSlug } from "@accutax/types";

export function ServiceSlugPage({ slug }: { slug: ServiceSlug }) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return (
    <MarketingShell>
      <MarketingPage title={service.name} description={service.description}>
        <ServiceDetail service={service} />
      </MarketingPage>
    </MarketingShell>
  );
}