import { SERVICE_SLUGS } from "@accutax/types";
import type { ServiceWorkflowModule } from "../../service-registry";

export const aopPartnershipWorkflow: ServiceWorkflowModule = {
  slug: SERVICE_SLUGS.AOP_PARTNERSHIP_REGISTRATION,
  steps: [
    { id: "entity", title: "AOP / partnership details" },
    { id: "partners", title: "Partners" },
    { id: "documents", title: "Partnership deed & KYC" },
    { id: "review", title: "Review & submit" },
  ],
};