import type { Metadata } from "next";
import { MarketingShell } from "@/components/layouts/marketing-shell";
import { ServicesPage } from "@/features/services/services-page";

export const metadata: Metadata = {
  title: "Services | AccuTax",
  description:
    "Tax filing, NTN and business registration, accounting, SECP setup and compliance advisory for business owners in Pakistan.",
};

export default function ServicesRoutePage() {
  return (
    <MarketingShell>
      <ServicesPage />
    </MarketingShell>
  );
}