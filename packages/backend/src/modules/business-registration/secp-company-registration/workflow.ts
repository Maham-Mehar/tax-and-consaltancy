import { SERVICE_SLUGS } from "@accutax/types";
import type { ServiceWorkflowModule } from "../../service-registry";

export const secpCompanyRegistrationWorkflow: ServiceWorkflowModule = {
  slug: SERVICE_SLUGS.SECP_COMPANY_REGISTRATION,
  steps: [
    { id: "company", title: "Company details" },
    { id: "directors", title: "Directors & shareholders" },
    { id: "documents", title: "Incorporation documents" },
    { id: "review", title: "Review & submit" },
  ],
};