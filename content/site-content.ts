export type ProductStatus = "IN DEVELOPMENT" | "COMING SOON" | "AVAILABLE";

export type Product = {
  name: string;
  division: "Geekix Life" | "Geekix Business";
  purpose: string;
  status: ProductStatus;
  href?: string;
};

export type NavigationItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

/**
 * Official domain is confirmed at launch via NEXT_PUBLIC_SITE_URL.
 * Until then metadata falls back to localhost and canonical URLs stay unset.
 */
export const siteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, "") : null;

/**
 * Official contact details are confirmed at launch via NEXT_PUBLIC_CONTACT_EMAIL.
 * No placeholder address is published until it is configured.
 */
export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null;

export const contactHref = contactEmail ? `mailto:${contactEmail}` : "#contact";

export const siteConfig = {
  name: "Geekix",
  title: "Geekix — Technology for Everyone. Solutions for Every Organization.",
  description:
    "Geekix builds thoughtful digital products for everyday life and dependable software that helps organizations move forward.",
  brandStatement: "Technology for everyone. Solutions for every organization.",
  supportingStatement:
    "Geekix builds thoughtful digital products for everyday life and powerful software for organizations. We turn real problems into useful, reliable technology.",
  locale: "en_US",
  copyright: "Geekix",
  signature: "Built with intent.",
} as const;

export const headerNavigation: NavigationItem[] = [
  { label: "Life", href: "#life" },
  { label: "Business", href: "#business" },
  { label: "About", href: "#about" },
];

export const footerNavigation: NavigationItem[] = [
  { label: "Home", href: "#top" },
  { label: "Life", href: "#life" },
  { label: "Business", href: "#business" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const mobileNavigation: NavigationItem[] = [
  { label: "Home", href: "#top" },
  ...headerNavigation,
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  eyebrow: "INDEPENDENT TECHNOLOGY COMPANY",
  headline: {
    first: "Technology for everyone.",
    secondLead: "Solutions for",
    secondTail: "every organization.",
  },
  supporting:
    "We build thoughtful digital products for everyday life and powerful software that helps organizations move forward.",
  primaryCta: { label: "Explore our world", href: "#divisions" },
  secondaryCta: { label: "Talk to Geekix", href: "#contact" },
  meta: "Two divisions · One company",
} as const;

export const divisionsContent = {
  label: "TWO DIRECTIONS. ONE PURPOSE.",
  headline: "Different problems. One belief in better technology.",
  life: {
    label: "01 / FOR EVERYONE",
    title: "Technology that makes everyday life better.",
    description:
      "Useful, accessible digital products built around real human needs.",
    cta: { label: "Explore Life", href: "#life" },
  },
  business: {
    label: "02 / FOR ORGANIZATIONS",
    title: "Software that moves organizations forward.",
    description:
      "Thoughtful business systems that simplify operations and help teams do their best work.",
    cta: { label: "Explore Business", href: "#business" },
  },
} as const;

export const lifeContent = {
  label: "01 — GEEKIX LIFE",
  headline: "Good technology should belong to everyone.",
  body: "We explore everyday challenges and turn them into simple, useful digital experiences. From learning to personal wellbeing, our goal is to make technology more accessible and meaningful.",
  tags: ["Human-centered", "Accessible by design", "Useful every day"],
  cta: { label: "Talk to us about Geekix Life", href: "#contact" },
  visualLabel: "FIELD NOTE / 01",
  visualCaption: "Everyday technology, shaped around people.",
} as const;

export const businessContent = {
  label: "02 — GEEKIX BUSINESS",
  headline: "Complex operations deserve thoughtful software.",
  body: "We build dependable business products that help organizations manage work, connect processes, and make better decisions.",
  tags: ["Business management", "Workflow systems", "Connected operations"],
  cta: { label: "Talk to us about Geekix Business", href: "#contact" },
  visualLabel: "SYSTEM VIEW / 02",
  visualCaption: "Structure first. Software that holds up.",
} as const;

export const philosophyContent = {
  label: "THE GEEKIX APPROACH",
  headlineLines: [
    "Start with people.",
    "Understand the problem.",
    "Engineer the solution.",
  ],
  principles: [
    {
      number: "01",
      title: "Understand deeply",
      description: "Start with real needs, context, and constraints.",
    },
    {
      number: "02",
      title: "Build thoughtfully",
      description:
        "Favor clarity, reliability, accessibility, and maintainability.",
    },
    {
      number: "03",
      title: "Improve continuously",
      description: "Learn from real use and keep making the product better.",
    },
  ],
} as const;

export const productsContent = {
  label: "IN THE WORKS",
  headline: "Ideas become products.",
  emptyStateTitle: "The first Geekix products are in development.",
  emptyStateBody:
    "We are shaping products in both divisions. When something is ready to share, it will appear here with an honest status and a clear purpose.",
  emptyStateStatus: "IN DEVELOPMENT",
} as const;

/**
 * Public products only. Add a product here once it can be described honestly.
 * Empty at launch, so the section renders its zero-state statement.
 */
export const products: Product[] = [];

export const contactContent = {
  label: "CONTACT",
  headline: "Have a problem worth solving?",
  body: "Whether you're exploring a new idea or looking for better ways to run your organization, we'd like to hear from you.",
  cta: "Start a conversation",
} as const;

export const socialLinks: SocialLink[] = [];
