/**
 * Canonical AccuTax service identifiers. URLs use the slug values.
 */
export const SERVICE_SLUGS = {
  FBR_TAX_FILING: "fbr-tax-filing",
  NTN_REGISTRATION: "ntn-registration",
  SECP_COMPANY_REGISTRATION: "secp-company-registration",
  SOLE_PROPRIETORSHIP_REGISTRATION: "sole-proprietorship-registration",
  AOP_PARTNERSHIP_REGISTRATION: "aop-partnership-registration",
  DNFBP_AML_COMPLIANCE: "dnbfb-aml-compliance",
} as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[keyof typeof SERVICE_SLUGS];

export const ALL_SERVICE_SLUGS: readonly ServiceSlug[] = Object.values(
  SERVICE_SLUGS,
);