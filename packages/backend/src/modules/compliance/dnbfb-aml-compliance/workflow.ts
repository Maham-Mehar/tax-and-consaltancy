import { SERVICE_SLUGS } from "@accutax/types";
import type { ServiceWorkflowModule } from "../../service-registry";

export const dnbfbAmlComplianceWorkflow: ServiceWorkflowModule = {
  slug: SERVICE_SLUGS.DNFBP_AML_COMPLIANCE,
  steps: [
    { id: "business-profile", title: "Business profile" },
    { id: "aml-questionnaire", title: "AML questionnaire" },
    { id: "beneficial-owners", title: "Beneficial owners" },
    { id: "documents", title: "Policies & records" },
    { id: "review", title: "Review & submit" },
  ],
};