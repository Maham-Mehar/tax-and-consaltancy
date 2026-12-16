import { SERVICE_SLUGS } from "@accutax/types";
import type { ServiceWorkflowModule } from "../../service-registry";

export const fbrTaxFilingWorkflow: ServiceWorkflowModule = {
  slug: SERVICE_SLUGS.FBR_TAX_FILING,
  steps: [
    { id: "taxpayer-info", title: "Taxpayer information" },
    { id: "income-details", title: "Income & deductions" },
    { id: "documents", title: "Supporting documents" },
    { id: "review", title: "Review & submit" },
  ],
};