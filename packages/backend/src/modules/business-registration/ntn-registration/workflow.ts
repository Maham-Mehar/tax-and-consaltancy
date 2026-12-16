import { SERVICE_SLUGS } from "@accutax/types";
import type { ServiceWorkflowModule } from "../../service-registry";

export const ntnRegistrationWorkflow: ServiceWorkflowModule = {
  slug: SERVICE_SLUGS.NTN_REGISTRATION,
  steps: [
    { id: "applicant", title: "Applicant details" },
    { id: "business", title: "Business particulars" },
    { id: "documents", title: "Identity & address proof" },
    { id: "review", title: "Review & submit" },
  ],
};