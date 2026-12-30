/** Verbatim copy from AccuTax Website Content handoff (12 December 2026). Do not edit wording. */

export const HERO_COPY = {
  eyebrow: "ACCUTAX — TAX, ACCOUNTING & BUSINESS SUPPORT",
  h1: "Tax & Business Consultancy Services in Pakistan",
  subheading:
    "Get practical support with tax returns, NTN registration, bookkeeping and business setup. Accutax helps business owners, SMEs and freelancers organise their finances and understand their next steps.",
  primaryCta: "Book a Consultation",
  secondaryCta: "Explore Our Services",
  supportingLine: "Clear advice. Organised records. Practical next steps.",
} as const;

export const HERO_UI = {
  eyebrowLead: "Accutax Helps You",
  trustRailLabel: "Why Accutax",
  brandSlideCta: { label: "Get Started", href: "/book-a-consultation" },
  slidePickerAriaLabel: "Choose slide",
  sectionHeadingId: "hero-heading",
} as const;

export const SITE_HEADER_COPY = {
  logoAlt: "AccuTax",
  menuOpenAriaLabel: "Open menu",
  menuCloseAriaLabel: "Close menu",
  consultationHref: "/book-a-consultation",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "How We Work", href: "/#how-we-work" },
    { label: "Tools & Resources", href: "/#tools" },
  ] as const,
} as const;

export const HOMEPAGE_METADATA = {
  title: "Tax & Business Consultancy in Pakistan | Accutax",
  description:
    "Accutax supports businesses and freelancers in Pakistan with tax returns, NTN registration, bookkeeping and business setup. Book a consultation.",
  openGraph: {
    title: "Accutax — Tax & Business Consultancy in Pakistan",
    description:
      "Practical support for tax returns, business registration, bookkeeping and your next business step.",
    type: "website" as const,
  },
} as const;

export const HOMEPAGE_MEDIA = {
  aboutPortrait: {
    src: "/images/accutax-about-consultation.jpg",
    alt: "Consultant reviewing financial documents with a client",
  },
  servicesCenter: {
    src: "/images/accutax-about-consultation.jpg",
    alt: "An Accutax consultant reviewing documents with a client",
    caption: HERO_COPY.supportingLine,
  },
  process: {
    consultation: { src: "/images/accutax-about-consultation.jpg", objectPosition: "22% 50%", alt: "" },
    desk: { src: "/images/accutax-hero-desk.jpg", objectPosition: "85% 50%", alt: "" },
  },
  taxCalculatorsBackground: "/images/bannerbg.png",
  toolsHero: "/images/AccuTax-Laptop-Orbit.png",
  advantageBanner: "/images/Tax-Shield-Banner.png",
} as const;

export const SERVICES_SECTION_COPY = {
  eyebrow: "Our Services",
  h2: "Tax, Accounting & Business Support",
  intro:
    "Get help with a specific requirement or choose ongoing support for your business finances and compliance.",
} as const;

export const HOMEPAGE_SERVICES = [
  {
    id: "income-tax",
    title: "Income Tax Return Filing",
    description:
      "Organise income records, prepare tax returns and complete authorised filings based on your needs.",
    cta: "Explore Tax Filing",
    href: "/services/fbr-tax-filing",
    contactService: "Income Tax Return Filing",
  },
  {
    id: "ntn",
    title: "NTN & Tax Registration",
    description:
      "Get help with FBR registration, business particulars and maintaining your tax registration profile.",
    cta: "Explore NTN Registration",
    href: "/services/ntn-registration",
    contactService: "NTN & Tax Registration",
  },
  {
    id: "bookkeeping",
    title: "Accounting & Bookkeeping",
    description:
      "Organise transactions, bank records and expenses with financial reports to track business performance.",
    cta: "Explore Bookkeeping",
    href: "/book-a-consultation",
    contactService: "Accounting & Bookkeeping",
  },
  {
    id: "sales-tax",
    title: "Sales Tax Support",
    description:
      "Understand sales tax requirements and get professional help with registration and return filing.",
    cta: "Discuss Sales Tax",
    href: "/book-a-consultation",
    contactService: "Sales Tax Support",
  },
  {
    id: "business-setup",
    title: "Business & Company Registration",
    description:
      "Get expert guidance on business registration, SECP incorporation, legal documents and compliance.",
    cta: "Explore Business Setup",
    href: "/services",
    contactService: "Business & Company Registration",
  },
  {
    id: "consultancy",
    title: "Business Consultancy",
    description:
      "Get practical support with budgets, cash flow and financial processes to plan your business growth.",
    cta: "Discuss Your Business",
    href: "/book-a-consultation",
    contactService: "Business Consultancy",
  },
] as const;

export const ABOUT_COPY = {
  eyebrow: "ABOUT ACCUTAX",
  displayTitle: "About Accutax",
  titleLead: "Helping You Make Sense of",
  titleAccent: "Tax and Business Finances",
  h2: "Helping You Make Sense of Tax and Business Finances",
  summary:
    "Accutax supports business owners, SMEs and freelancers in Pakistan with tax, accounting and business setup — organised records, clear next steps, and advice shaped around how you work.",
  features: [
    {
      title: "Trusted Expertise",
      description:
        "Professional support for tax, accounting and business setup, with guidance you can follow.",
    },
    {
      title: "Support That Fits",
      description:
        "Advice shaped around your business activities, record volume and how you prefer to work.",
    },
    {
      title: "Clear Scope & Documents",
      description:
        "Understand what we need from you and what is included before work begins.",
    },
    {
      title: "Practical Next Steps",
      description:
        "Organised records and a clear plan for filings, compliance and ongoing accounting.",
    },
  ] as const,
  factorsH2: "What You Can Expect",
  cta: "Discuss Your Requirements",
} as const;

export const ADVANTAGE_COPY = {
  eyebrow: "A MORE ORGANISED WAY TO WORK",
  ctaCard: {
    titleLead: "Ready to Simplify Your",
    titleAccent: "Tax & Business Matters?",
    subline: "Get clear guidance and professional support for your business.",
    cta: "Discuss Your Business Needs",
  },
} as const;

export const PROCESS_COPY = {
  eyebrow: "HOW WE WORK",
  kicker: "How It Works",
  h2: "From First Conversation to Your Next Step",
  intro:
    "Know what is happening at each stage, with defined steps and clear responsibilities throughout.",
  cta: "Start with a Consultation",
} as const;

export const PROCESS_STEPS = [
  {
    title: "01 — Understand Your Business",
    description:
      "Tell us about your business activities, current registrations and the support you need.",
  },
  {
    title: "02 — Agree the Scope",
    description:
      "We outline the work, required documents, responsibilities and professional fees before work begins.",
  },
  {
    title: "03 — Review & Prepare",
    description:
      "We review the information provided, identify missing details and prepare the relevant accounts, calculations or documents.",
  },
] as const;

export const WHY_COPY = {
  eyebrow: "WHY ACCUTAX",
  h2: "Support You Can Understand. A Process You Can Follow.",
  intro:
    "Our approach makes the work easier to understand, from the first document request to the final deliverable.",
  cta: "Talk to Accutax",
} as const;

export const WHY_CHOOSE = [
  {
    title: "Clear Communication",
    description:
      "Understand the work, required information, and key decisions without unnecessary jargon.",
  },
  {
    title: "Support That Fits",
    description:
      "Choose services based on your business activities, record volume, and current needs.",
  },
  {
    title: "Organised Documentation",
    description:
      "A structured checklist helps keep your records and supporting information easier to manage.",
  },
  {
    title: "Agreed Scope & Fees",
    description:
      "Know what is included and how any additional work will be handled before it begins.",
  },
  {
    title: "Review Before Submission",
    description:
      "Review your prepared information before authorised filings are completed.",
  },
  {
    title: "Ongoing Support Options",
    description:
      "Connect one-time requirements with ongoing accounting and compliance support.",
  },
] as const;

export const TAX_CALCULATORS_COPY = {
  eyebrow: "TAX TOOLS",
  h2: "Tax Calculators",
  backgroundSrc: HOMEPAGE_MEDIA.taxCalculatorsBackground,
} as const;

export const TAX_CALCULATORS = [
  {
    id: "income-tax",
    title: "Income Tax Calculator",
    description: "Salary, individual and business income tax estimates.",
    href: "/book-a-consultation",
  },
  {
    id: "sales-tax",
    title: "Sales Tax Calculator",
    description: "Calculate sales tax on goods, services and invoices.",
    href: "/book-a-consultation",
  },
  {
    id: "withholding",
    title: "Withholding Tax Calculator",
    description: "Estimate tax deductions on payments and transactions.",
    href: "/book-a-consultation",
  },
  {
    id: "business-aop",
    title: "Business & AOP Tax Calculator",
    description: "Estimate tax for sole proprietors, AOPs and businesses.",
    href: "/book-a-consultation",
  },
] as const;

export const TOOLS_COPY = {
  eyebrow: "TOOLS & RESOURCES",
  h2: "Helpful Tax Tools & Official Portals",
  intro:
    "Find useful resources for taxpayer checks, tax filings and company registration. If you are unsure which process applies, Accutax can help you understand your next step.",
  note: "These links open official government websites. Accutax is an independent service provider.",
  exploreCta: "Explore Portals",
  heroImage: HOMEPAGE_MEDIA.toolsHero,
} as const;

/** Official portal cards — building imagery for the tools section grid. */
export const TOOL_RESOURCES = [
  {
    id: "fbr-iris",
    titleLines: ["FBR IRIS", "Service"] as const,
    description:
      "Access the official portal for income tax registration, return filing and taxpayer verification options.",
    cta: "Open FBR IRIS",
    href: "https://iris.fbr.gov.pk/",
    image: "/images/tools-portal-fbr.jpg",
    imagePosition: "72% center",
  },
  {
    id: "secp",
    titleLines: ["SECP Company", "Services"] as const,
    description:
      "Open SECP's official portal for company incorporation and relevant corporate filings.",
    cta: "Open SECP eZfile",
    href: "https://leap.secp.gov.pk/",
    image: "/images/tools-portal-secp.jpg",
    imagePosition: "78% center",
  },
  {
    id: "pra",
    titleLines: ["Punjab Services", "Tax Portal"] as const,
    description:
      "Access PRA's official portal for relevant Punjab services tax registration, returns and verification services.",
    cta: "Open PRA Portal",
    href: "https://e.pra.punjab.gov.pk/public/txplogin.xhtml",
    image: "/images/tools-portal-pra.jpg",
    imagePosition: "70% center",
  },
] as const;

export const FAQ_COPY = {
  eyebrow: "FAQ",
  h2: "Your Questions, Answered",
  sectionId: "faqs",
  headingId: "faq-heading",
} as const;

export const FAQ_ITEMS = [
  {
    question: "What services does Accutax provide?",
    answer:
      "Accutax provides support with tax return preparation and authorised filing, NTN registration, bookkeeping, business setup and agreed compliance work. We recommend a service scope based on your business and the help you need.",
  },
  {
    question: "Who can work with Accutax?",
    answer:
      "We support business owners, SMEs, startups and freelancers in Pakistan. The appropriate service depends on your business activities, structure and financial records.",
  },
  {
    question: "Does getting an NTN automatically make me an active taxpayer?",
    answer:
      "No. Tax registration, return filing and inclusion in the relevant Active Taxpayer List are separate matters. Accutax can help you review your registration, filing history and the next steps relevant to your circumstances.",
  },
  {
    question: "What documents will I need?",
    answer:
      "The document list depends on the service. After understanding your requirements, we provide a checklist of the relevant identity, business, financial and previous filing records.",
  },
  {
    question: "Can I get help with just one requirement?",
    answer:
      "Yes. You can discuss a specific task, such as a tax return or registration, or request an ongoing accounting and compliance plan.",
  },
  {
    question: "How are professional fees decided?",
    answer:
      "Fees depend on the agreed scope, record volume and complexity of the work. Government fees, tax payments and other external charges are identified separately in your proposal.",
  },
] as const;

export const CONTACT_COPY = {
  eyebrow: "Book a Consultation",
  h2: "Let's Make Your Next Business Step Clearer",
  body: "Need help with a tax return, business registration or ongoing accounting? Tell us what you are working on, and we will help you identify the support you need.",
  highlights: [
    "We reply with a clear scope and practical next steps.",
    "Fees are agreed upfront; government and tax payments are quoted separately.",
    "Returns, NTN, bookkeeping and company setup — tell us what you need.",
  ] as const,
  submit: "Send Enquiry",
  helper:
    "Please describe your enquiry without including passwords, identification numbers or bank details.",
  success:
    "Thank you for contacting Accutax. Your enquiry has been received. We will contact you using the details provided.",
} as const;

export const CONTACT_SERVICE_OPTIONS = [
  "Income Tax Return Filing",
  "NTN & Tax Registration",
  "Accounting & Bookkeeping",
  "Sales Tax Support",
  "Business & Company Registration",
  "Business Consultancy",
] as const;

export const FOOTER_COPY = {
  tagline: "TAX · CONSULT · GROW",
  brandDescription:
    "Your trusted partner for tax, compliance and business advisory services in Pakistan.",
  quickLinks: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "How We Work", href: "/#how-we-work" },
    { label: "Tools & Resources", href: "/#tools" },
    { label: "Book a Consultation", href: "/book-a-consultation" },
  ] as const,
  policyLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ] as const,
  phone: "+92 300 1234567",
  email: "info@accutax.pk",
  address: "123 Business Avenue, Islamabad, Pakistan",
  newsletterTitle: "Stay Updated",
  newsletterIntro: "Get the latest tax tips and business insights.",
  newsletterPlaceholder: "Your Email Address",
  trustedLabel: "TRUSTED & SECURE",
  copyright: "© 2026 AccuTax. All rights reserved.",
} as const;

export const FOOTER_SOCIAL = [
  { id: "linkedin", label: "LinkedIn", href: "#" },
  { id: "x", label: "X (Twitter)", href: "#" },
  { id: "facebook", label: "Facebook", href: "#" },
  { id: "youtube", label: "YouTube", href: "#" },
] as const;

export type HeroSlide = {
  id: string;
  /** Typed into the eyebrow: "[ Accutax Helps You <verb>_ ]" */
  verb: string;
  titleLines: readonly string[];
  /** Word in the title drawn in the brand violet */
  accent?: string;
  description: string;
  cta: { label: string; href: string };
};

function heroSlideFromService(id: (typeof HOMEPAGE_SERVICES)[number]["id"]) {
  const service = HOMEPAGE_SERVICES.find((item) => item.id === id)!;
  return {
    id: service.id,
    description: service.description,
    cta: { label: service.cta, href: service.href },
  };
}

/** First slide is the brand hero; the rest walk through core services. */
export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "hero",
    verb: "Grow",
    titleLines: ["Empowering Your", "Financial Future"],
    accent: "Financial",
    description: HERO_COPY.subheading,
    cta: HERO_UI.brandSlideCta,
  },
  {
    ...heroSlideFromService("income-tax"),
    verb: "File",
    titleLines: ["Income Tax", "Return Filing"],
    accent: "Income",
    description:
      "Support with organising income records, preparing tax returns and completing authorised filings based on your circumstances. Review your prepared information before anything is submitted.",
    cta: { label: HOMEPAGE_SERVICES[0].cta, href: HOMEPAGE_SERVICES[0].href },
  },
  {
    ...heroSlideFromService("ntn"),
    verb: "Register",
    titleLines: ["NTN & Tax", "Registration"],
    accent: "NTN",
    description:
      "Get help with FBR registration, business particulars and the information needed to maintain your tax registration profile, with clear document requirements and guidance on your next steps.",
    cta: { label: HOMEPAGE_SERVICES[1].cta, href: HOMEPAGE_SERVICES[1].href },
  },
  {
    ...heroSlideFromService("bookkeeping"),
    verb: "Organise",
    titleLines: ["Accounting &", "Bookkeeping"],
    accent: "Accounting",
    description:
      "Keep transactions, bank records and expenses organised, with clear financial reports that help you understand your business performance, plus monthly accounting support where agreed.",
    cta: { label: HOMEPAGE_SERVICES[2].cta, href: HOMEPAGE_SERVICES[2].href },
  },
  {
    ...heroSlideFromService("business-setup"),
    verb: "Set Up",
    titleLines: ["Business & Company", "Registration"],
    accent: "Business",
    description:
      "Understand your business setup options and get practical support with registration documents, SECP company incorporation requirements and the next compliance steps for your business.",
    cta: { label: HOMEPAGE_SERVICES[4].cta, href: HOMEPAGE_SERVICES[4].href },
  },
];

/** Bottom-rail trust points (split from HERO_COPY.supportingLine). */
export const HERO_TRUST_POINTS = HERO_COPY.supportingLine
  .split(".")
  .map((part) => part.trim())
  .filter(Boolean);