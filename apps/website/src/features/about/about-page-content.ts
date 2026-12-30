export const ABOUT_PAGE_COPY = {
  breadcrumbs: { home: "Home", current: "About Us" },
  banner: {
    title: "About Us",
    image: {
      src: "/images/accutax-hero-desk.jpg",
      alt: "AccuTax team supporting business owners with tax and compliance",
    },
    introLead: "Your partner for tax, accounting and compliance in Pakistan.",
    introBody:
      "We help business owners, SMEs and freelancers understand what is required, prepare documents with confidence, and move through filings and registrations with clear scope and professional support.",
  },
  intro: {
    eyebrow: "What we do",
    headline: "Key areas we support at every stage",
    keyAreasTitle: "Key Areas We Focus On",
    keyAreas: [
      "Income Tax & FBR Filing",
      "NTN & Business Registration",
      "Accounting & Bookkeeping",
      "Sales Tax Support",
      "SECP & Company Setup",
      "Compliance & Record Organisation",
      "Scope, Fees & Timelines",
      "Ongoing Advisory Support",
    ] as const,
  },
  story: {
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
  vision: {
    eyebrow: "What Drives Us",
    headline: "Values Powering Our Vision",
    description:
      "We believe tax and compliance support should be clear, dependable and aligned with how your business runs. These principles guide every filing, review and conversation — from first scope to final delivery.",
    cta: { label: "View All Services", href: "/services" },
    cards: [
      {
        icon: "clarity",
        title: "Clarity",
        description:
          "We explain tax, compliance and documentation in plain language so you know what is required and what happens next.",
      },
      {
        icon: "transparency",
        title: "Transparency",
        description:
          "Open scope, fees and timelines before work begins — so expectations stay aligned from the first conversation.",
      },
      {
        icon: "excellence",
        title: "Professional Standards",
        description:
          "Qualified guidance on tax, accounting and registration with organised delivery you can rely on at each milestone.",
      },
      {
        icon: "partnership",
        title: "Client Partnership",
        description:
          "Support shaped around your business activities — whether you need one-off help or ongoing compliance alongside growth.",
      },
    ] as const,
  },
  mission: {
    eyebrow: "Our Mission",
    headline: "Clear Tax & Business Support That Helps You Move Forward",
    description:
      "We make tax, accounting and compliance easier to understand for business owners in Pakistan — with organised processes, clear scope, and support you can rely on.",
    points: [
      "Plain-language guidance on what is required and what happens next",
      "Structured document checklists and organised reviews before filing",
      "Honest scope, fees and timelines agreed before work begins",
    ] as const,
    cta: { label: "Book a Consultation", href: "/book-a-consultation" },
    collage: [
      {
        src: "/images/accutax-about-consultation.jpg",
        alt: "AccuTax consultant reviewing documents with a client",
      },
      {
        src: "/images/accutax-hero-desk.jpg",
        alt: "Professional working on business accounts at a desk",
      },
      {
        src: "/images/accutax-tax-consultancy-hero.jpg",
        alt: "Tax and business advisory meeting",
      },
    ] as const,
  },
  services: {
    eyebrow: "Our Services",
    headlineLead: "Tax, Registration &",
    headlineAccent: "Business Support",
    description:
      "From income tax filing and NTN registration to bookkeeping and company setup — choose focused help for a single requirement or structured support as your business grows.",
    cta: { label: "View All Services", href: "/services" },
    cards: [
      {
        title: "Income Tax & FBR",
        subtitle: "Returns & filings",
        image: "/images/accutax-tax-consultancy-hero.jpg",
        href: "/services/fbr-tax-filing",
      },
      {
        title: "NTN & Registration",
        subtitle: "FBR profiles & setup",
        image: "/images/accutax-hero-desk.jpg",
        href: "/services/ntn-registration",
      },
      {
        title: "Accounting & Books",
        subtitle: "Records & reporting",
        image: "/images/accutax-accounting-support-banner.jpg",
        href: "/book-a-consultation?service=Accounting%20%26%20Bookkeeping",
      },
      {
        title: "Sales Tax",
        subtitle: "Registration & returns",
        image: "/images/Punjab-Services-Tax-Portal.png",
        href: "/book-a-consultation?service=Sales%20Tax%20Support",
      },
      {
        title: "Business Registration",
        subtitle: "SECP & company setup",
        image: "/images/Modern-SECP.png",
        href: "/services/secp-company-registration",
      },
      {
        title: "Business Advisory",
        subtitle: "Planning & consultancy",
        image: "/images/accutax-about-consultation.jpg",
        href: "/book-a-consultation?service=Business%20Consultancy",
      },
    ] as const,
  },
  trust: {
    eyebrow: "Why AccuTax",
    headline: "Built on clarity, scope and dependable delivery",
    description:
      "We combine plain-language guidance, organised processes and professional support so you can manage tax, accounting and compliance with confidence.",
    bgImage: "/images/accutax-about-consultation.jpg",
    stats: [
      {
        value: "95%",
        title: "Client retention",
        description: "Long-term relationships built on clear communication and consistent delivery.",
      },
      {
        value: "500+",
        title: "Filings supported",
        description: "Income tax, registrations and compliance work for owners across Pakistan.",
      },
      {
        value: "48hr",
        title: "Scope turnaround",
        description: "Typical response to outline requirements, documents and timelines after enquiry.",
      },
      {
        value: "100%",
        title: "Transparent scope",
        description: "Fees and milestones agreed before work begins — no surprises mid-engagement.",
      },
    ] as const,
  },
  why: {
    eyebrow: "Why Choose Us?",
    headline: "Why Choose AccuTax for Your Tax & Business Support?",
    imageAlt: "AccuTax consultant supporting a client",
    cards: [
      {
        title: "Certified Professional Support",
        description:
          "Qualified guidance on tax, accounting and registration work with a process you can follow step by step.",
      },
      {
        title: "Clear Communication",
        description:
          "Understand what we need from you, what is included in the scope, and when key milestones will be completed.",
      },
      {
        title: "Tailored to Your Business",
        description:
          "Support shaped around your activities, transaction volume, and whether you need one-off or ongoing help.",
      },
      {
        title: "Organised Documentation",
        description:
          "Structured document requests and reviews so your records stay easier to manage before and after filing.",
      },
    ] as const,
  },
} as const;