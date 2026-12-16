import { SERVICE_SLUGS, type ServiceSlug } from "./service-slugs";

export type ServiceCategory = "tax" | "business-registration" | "compliance";

export interface AccuTaxServiceDefinition {
  slug: ServiceSlug;
  name: string;
  category: ServiceCategory;
  description: string;
  href: `/services/${string}`;
}

export const ACCUTAX_SERVICE_CATALOG: readonly AccuTaxServiceDefinition[] = [
  {
    slug: SERVICE_SLUGS.FBR_TAX_FILING,
    name: "FBR Tax Filing",
    category: "tax",
    description: "Professional FBR income tax return preparation and filing.",
    href: `/services/${SERVICE_SLUGS.FBR_TAX_FILING}`,
  },
  {
    slug: SERVICE_SLUGS.NTN_REGISTRATION,
    name: "NTN Registration",
    category: "business-registration",
    description: "National Tax Number registration with FBR.",
    href: `/services/${SERVICE_SLUGS.NTN_REGISTRATION}`,
  },
  {
    slug: SERVICE_SLUGS.SECP_COMPANY_REGISTRATION,
    name: "SECP Company Registration",
    category: "business-registration",
    description: "Private company incorporation through SECP.",
    href: `/services/${SERVICE_SLUGS.SECP_COMPANY_REGISTRATION}`,
  },
  {
    slug: SERVICE_SLUGS.SOLE_PROPRIETORSHIP_REGISTRATION,
    name: "Sole Proprietorship Registration",
    category: "business-registration",
    description: "Register a sole proprietorship business entity.",
    href: `/services/${SERVICE_SLUGS.SOLE_PROPRIETORSHIP_REGISTRATION}`,
  },
  {
    slug: SERVICE_SLUGS.AOP_PARTNERSHIP_REGISTRATION,
    name: "AOP / Partnership Registration",
    category: "business-registration",
    description: "Association of persons and partnership registration.",
    href: `/services/${SERVICE_SLUGS.AOP_PARTNERSHIP_REGISTRATION}`,
  },
  {
    slug: SERVICE_SLUGS.DNFBP_AML_COMPLIANCE,
    name: "DNFBP & AML Compliance",
    category: "compliance",
    description: "Designated non-financial businesses and AML compliance.",
    href: `/services/${SERVICE_SLUGS.DNFBP_AML_COMPLIANCE}`,
  },
] as const;

export function getServiceBySlug(
  slug: string,
): AccuTaxServiceDefinition | undefined {
  return ACCUTAX_SERVICE_CATALOG.find((s) => s.slug === slug);
}