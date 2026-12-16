import { registerServiceModule } from "./service-registry";
import { aopPartnershipWorkflow } from "./business-registration/aop-partnership-registration/workflow";
import { ntnRegistrationWorkflow } from "./business-registration/ntn-registration/workflow";
import { secpCompanyRegistrationWorkflow } from "./business-registration/secp-company-registration/workflow";
import { soleProprietorshipWorkflow } from "./business-registration/sole-proprietorship-registration/workflow";
import { dnbfbAmlComplianceWorkflow } from "./compliance/dnbfb-aml-compliance/workflow";
import { fbrTaxFilingWorkflow } from "./tax-services/fbr-tax-filing/workflow";

let bootstrapped = false;

/** Registers all AccuTax service workflow modules (idempotent). */
export function bootstrapServiceModules() {
  if (bootstrapped) return;
  [
    fbrTaxFilingWorkflow,
    ntnRegistrationWorkflow,
    secpCompanyRegistrationWorkflow,
    soleProprietorshipWorkflow,
    aopPartnershipWorkflow,
    dnbfbAmlComplianceWorkflow,
  ].forEach(registerServiceModule);
  bootstrapped = true;
}