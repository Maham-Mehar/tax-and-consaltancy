import { SERVICE_SLUGS } from "@accutax/types";
import type { ServiceWorkflowModule } from "../../service-registry";

export const soleProprietorshipWorkflow: ServiceWorkflowModule = {
  slug: SERVICE_SLUGS.SOLE_PROPRIETORSHIP_REGISTRATION,
  steps: [
    { id: "proprietor", title: "Proprietor details" },
    { id: "business", title: "Business information" },
    { id: "documents", title: "Required documents" },
    { id: "review", title: "Review & submit" },
  ],
};