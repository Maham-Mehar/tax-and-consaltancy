import type { Metadata } from "next";

export const SERVICES_PAGE_FAQ = {
  copy: {
    eyebrow: "FAQ",
    h2: "Your Questions, Answered",
    sectionId: "faqs",
    headingId: "faq-heading",
  },
  items: [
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
  ],
} as const;

export const SERVICES_PAGE_METADATA: Metadata = {
  title: "Services | AccuTax",
  description:
    "Tax filing, NTN and business registration, accounting, SECP setup and compliance advisory for business owners in Pakistan.",
};

export const SERVICES_PAGE_COPY = {
  breadcrumbs: { home: "Home", current: "Services" },
  hero: {
    sectionHeadingId: "services-hero-heading",
    title: "Our Services",
    image: {
      src: "/images/accutax-about-consultation.jpg",
      alt: "AccuTax professionals supporting business owners with tax and compliance",
    },
    introLead: "Structured tax & business support for owners in Pakistan.",
    introBody:
      "From NTN registration and FBR filing to bookkeeping, SECP setup and ongoing advisory — defined scope, organised documents and professional delivery at each step.",
  },
  experience: {
    waveLayerSrc: "/images/layer-waves.png",
    sectionHeadingId: "services-experience-heading",
    badgeValue: "20",
    badgeLines: ["Years Of", "Experience"] as const,
    images: {
      primary: {
        src: "/images/accutax-about-consultation.jpg",
        alt: "AccuTax consultant working with a business owner",
      },
      secondary: {
        src: "/images/accutax-hero-desk.jpg",
        alt: "Team reviewing accounts and tax documents at a desk",
      },
    },
    titleLine1: "Tax & Compliance Support",
    titleLine2: "For Business Owners",
    description:
      "AccuTax supports SMEs, freelancers and growing companies with organised tax filing, registrations, bookkeeping and advisory — turning complex requirements into clear scope, structured checklists and professional delivery.",
    highlights: [
      {
        id: "standards",
        title: "Professional Standards",
        description:
          "Qualified guidance on income tax, sales tax, SECP and registrations with organised reviews before every filing.",
      },
      {
        id: "trust",
        title: "Trusted Delivery",
        description:
          "Honest scope, fees and timelines agreed upfront — with support shaped around how your business actually operates.",
      },
    ] as const,
    signature: {
      name: "AccuTax Advisory",
      role: "Tax & Business Consultancy — Pakistan",
    },
  },
  splitBlock: {
    eyebrow: "Our Services",
    headlineLine1: "Tax, Registration &",
    headlineLine2: "Compliance Made Clear",
    panelBackgroundColor: "#001732",
    sectionHeadingId: "services-split-heading",
    autoIntervalMs: 5000,
    primaryCta: {
      label: "Book a Consultation",
      href: "/book-a-consultation",
    },
    mediaCta: {
      label: "Tax Clarity Starts Here",
      href: "/book-a-consultation",
    },
    panels: {
      tax: {
        headlineLine1: "Income Tax Filing &",
        headlineLine2: "FBR Tax Services",
        description:
          "Get professional income tax return filing, FBR tax compliance and documentation support for individuals, freelancers and businesses across Pakistan.",
        image: {
          src: "/images/accutax-tax-consultancy-hero.jpg",
          alt: "AccuTax consultants providing income tax filing and FBR tax services",
        },
      },
      ntn: {
        headlineLine1: "NTN Registration &",
        headlineLine2: "FBR Profile Setup",
        description:
          "Register your NTN, set up your FBR taxpayer profile and get assistance with tax registration requirements and documentation in Pakistan.",
        image: {
          src: "/images/accutax-about-consultation.jpg",
          alt: "AccuTax advisor supporting NTN registration and FBR profile setup",
        },
      },
      books: {
        headlineLine1: "Accounting, Bookkeeping",
        headlineLine2: "& Financial Reporting",
        description:
          "Keep your business finances organised with professional bookkeeping, transaction records, expense tracking and accurate financial reporting.",
        image: {
          src: "/images/accutax-accounting-support-banner.jpg",
          alt: "Professional accounting, bookkeeping and financial reporting support",
        },
      },
      "sales-tax": {
        headlineLine1: "Sales Tax Registration &",
        headlineLine2: "Return Filing",
        description:
          "Get assistance with sales tax registration, sales tax return filing and documentation to manage your business tax obligations in Pakistan.",
        image: {
          src: "/images/Punjab-Services-Tax-Portal.png",
          alt: "Sales tax registration and return filing support",
        },
      },
      business: {
        headlineLine1: "SECP Company &",
        headlineLine2: "Business Registration",
        description:
          "Get support with SECP company registration, sole proprietorship and partnership registration, including documentation and business incorporation requirements.",
        image: {
          src: "/images/Modern-SECP.png",
          alt: "SECP company and business registration support",
        },
      },
      consultancy: {
        headlineLine1: "Business Consultancy &",
        headlineLine2: "Compliance Support",
        description:
          "Get practical business consultancy, financial organisation and compliance guidance to manage your operations and support sustainable business growth.",
        image: {
          src: "/images/accutax-hero-desk.jpg",
          alt: "Business consultancy and compliance support at AccuTax",
        },
      },
    },
  },
  offerings: {
    sectionHeadingId: "services-offerings-heading",
    bannerBackgroundColor: "#001A41",
    headline: "Why Choose AccuTax for Your Tax & Business Support?",
    subheadline:
      "Professional tax, registration and compliance support with clear scope, organised documents and dependable delivery.",
    cards: [
      {
        id: "professional",
        title: "Certified Professional Support",
        description:
          "Qualified guidance on tax, accounting and registration with a process you can follow step by step.",
      },
      {
        id: "communication",
        title: "Clear Communication",
        description:
          "Know what we need, what is in scope, and when key milestones will be completed.",
      },
      {
        id: "tailored",
        title: "Tailored to Your Business",
        description:
          "Support shaped around your activities, volume, and whether you need one-off or ongoing help.",
      },
      {
        id: "documents",
        title: "Organised Documentation",
        description:
          "Structured document requests and reviews so records stay easier to manage before and after filing.",
      },
    ] as const,
    showcase: {
      headlineLines: ["Clear scope.", "Organised filings.", "Lasting compliance."],
      cta: {
        label: "Book a Consultation",
        href: "/book-a-consultation",
        ariaLabel: "Book a consultation with AccuTax",
      },
      featureCards: [
        {
          id: "professional",
          title: "Certified Professional Support",
          description:
            "Qualified guidance on tax, accounting and registration with a clear, step-by-step process.",
        },
        {
          id: "communication",
          title: "Clear Communication",
          description:
            "Know what we need, what is in scope, and when key milestones will be completed.",
        },
        {
          id: "tailored",
          title: "Tailored to Your Business",
          description:
            "Support shaped around your activities, volume, and one-off or ongoing requirements.",
        },
        {
          id: "documents",
          title: "Organised Documentation",
          description:
            "Structured document requests and reviews so records stay manageable before and after filing.",
        },
      ] as const,
    },
  },
  madeClear: {
    srTitle: "Service categories",
    tabListLabel: "Browse service categories",
    tabs: [
      { id: "tax", label: "Income Tax & FBR", href: "/services/fbr-tax-filing" },
      { id: "ntn", label: "NTN & Registration", href: "/services/ntn-registration" },
      {
        id: "books",
        label: "Accounting & Books",
        href: "/book-a-consultation?service=Accounting%20%26%20Bookkeeping",
      },
      {
        id: "sales-tax",
        label: "Sales Tax",
        href: "/book-a-consultation?service=Sales%20Tax%20Support",
      },
      {
        id: "business",
        label: "Business Registration",
        href: "/services/secp-company-registration",
      },
      {
        id: "consultancy",
        label: "Business Consultancy",
        href: "/book-a-consultation?service=Business%20Consultancy",
      },
    ] as const,
  },
  faq: SERVICES_PAGE_FAQ,
} as const;