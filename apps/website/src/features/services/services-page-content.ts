export const SERVICES_PAGE_COPY = {
  breadcrumbs: { home: "Home", current: "Services" },
  hero: {
    title: "Our Services",
    image: {
      src: "/images/accutax-about-consultation.jpg",
      alt: "AccuTax professionals supporting business owners with tax and compliance",
    },
    introLead: "Structured tax & business support for owners in Pakistan.",
    introBody:
      "From NTN registration and FBR filing to bookkeeping, SECP setup and ongoing advisory — defined scope, organised documents and professional delivery at each step.",
  },
  splitBlock: {
    eyebrow: "Our Services",
    headlineLine1: "Tax, Registration &",
    headlineLine2: "Compliance Made Clear",
    autoIntervalMs: 5000,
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
} as const;