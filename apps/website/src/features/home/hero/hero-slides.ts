import { HERO_COPY, HOMEPAGE_SERVICES } from "../data/homepage-content";

export type HeroSlide = {
  id: string;
  /** typed into the eyebrow: "[ Accutax Helps You <verb>_ ]" */
  verb: string;
  titleLines: readonly string[];
  /** word in the title drawn in the brand violet */
  accent?: string;
  description: string;
  cta: { label: string; href: string };
};

const service = (id: (typeof HOMEPAGE_SERVICES)[number]["id"]) => {
  const s = HOMEPAGE_SERVICES.find((item) => item.id === id)!;
  return { id: s.id, description: s.description, cta: { label: s.cta, href: s.href } };
};

/**
 * First slide is the brand hero; the rest walk through the core services. Slide descriptions are
 * written to a similar length (about 180-200 characters) so every slide fills the same 3 lines.
 */
export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "hero",
    verb: "Grow",
    titleLines: ["Empowering Your", "Financial Future"],
    accent: "Financial",
    description: HERO_COPY.subheading,
    cta: { label: "Get Started", href: "/book-a-consultation" },
  },
  {
    ...service("income-tax"),
    verb: "File",
    titleLines: ["Income Tax", "Return Filing"],
    accent: "Income",
    description:
      "Support with organising income records, preparing tax returns and completing authorised filings based on your circumstances. Review your prepared information before anything is submitted.",
  },
  {
    ...service("ntn"),
    verb: "Register",
    titleLines: ["NTN & Tax", "Registration"],
    accent: "NTN",
    description:
      "Get help with FBR registration, business particulars and the information needed to maintain your tax registration profile, with clear document requirements and guidance on your next steps.",
  },
  {
    ...service("bookkeeping"),
    verb: "Organise",
    titleLines: ["Accounting &", "Bookkeeping"],
    accent: "Accounting",
    description:
      "Keep transactions, bank records and expenses organised, with clear financial reports that help you understand your business performance, plus monthly accounting support where agreed.",
  },
  {
    ...service("business-setup"),
    verb: "Set Up",
    titleLines: ["Business & Company", "Registration"],
    accent: "Business",
    description:
      "Understand your business setup options and get practical support with registration documents, SECP company incorporation requirements and the next compliance steps for your business.",
  },
];

/** Bottom-rail trust points, from HERO_COPY.supportingLine. */
export const HERO_TRUST_POINTS = HERO_COPY.supportingLine
  .split(".")
  .map((part) => part.trim())
  .filter(Boolean);
