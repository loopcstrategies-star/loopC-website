/** Site-wide company identity. Empty contact fields stay unpublished. */

export const siteConfig = {
  brand: "LoopC",
  name: "LoopC Business Strategies",
  legalName: "LoopC Business Strategies",
  tagline: "Technology that moves your business forward.",
  brandStatement: "Business software. Enterprise solutions. Digital products.",
  description:
    "LoopC builds business software and digital products — LoopC BCS for business control, plus custom software, websites, web applications and mobile apps.",
  supportingLine:
    "From powerful business management systems and industry-specific solutions to custom websites, web applications and mobile apps, LoopC helps businesses simplify operations and accelerate growth.",
  footerTagline: "Technology that moves your business forward.",
  productionUrl: "https://www.loopcstrategies.com",

  positioning: {
    eyebrow: "Business software · Enterprise solutions · Digital products",
    heroHeadline: "Software Solutions for Every Business. Built for What's Next.",
    bcsHeadline: "One Business Platform. Greater Control.",
    finalCtaHeadline: "Let's Build Something That Moves Your Business Forward.",
    finalCtaCopy:
      "Book a LoopC BCS demo or tell us about the software you want to build. We'll help you find the right path.",
  },

  location: {
    area: "OMR",
    city: "Chennai",
    region: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
    display: "OMR, Chennai, Tamil Nadu, India",
    short: "OMR, Chennai",
  },

  /**
   * Public contact. Leave empty until verified.
   * The UI and JSON-LD omit unpublished fields.
   */
  contactEmail: "business@loopcstrategies.com",
  salesEmail: "",
  whatsappE164: "",
  phoneDisplay: "",
  phoneTel: "",
  gstNumber: "",
  businessHours: "",

  social: {
    linkedIn: "",
    x: "",
    youTube: "",
  },

  legal: {
    lastUpdated: "2026-08-12",
    lastUpdatedDisplay: "12 August 2026",
    governingRegion: "Tamil Nadu, India",
    enquiryRetention:
      "We keep enquiry details only as long as needed to respond, and — if we work together — to deliver the engagement. We do not sell personal information.",
  },
} as const;

const PLACEHOLDER_MARKERS = [
  "placeholder",
  "919876543210",
  "9876543210",
  "+91 44 4000 0000",
  "+914440000000",
  "hello@loopc.com",
  "sales@loopc.com",
  "aaaaa0000a1z5",
  "nungambakkam",
  "example.com",
  "changeme",
  "todo",
] as const;

export function isPublished(value: string | undefined | null): value is string {
  if (!value || !value.trim()) return false;
  const normalized = value.trim().toLowerCase();
  return !PLACEHOLDER_MARKERS.some((marker) => normalized.includes(marker));
}

export function getPublishedEmail(): string | null {
  if (isPublished(siteConfig.contactEmail)) return siteConfig.contactEmail;
  if (isPublished(siteConfig.salesEmail)) return siteConfig.salesEmail;
  return null;
}

export function getWhatsAppUrl(prefill?: string): string | null {
  if (!isPublished(siteConfig.whatsappE164)) return null;
  const base = `https://wa.me/${siteConfig.whatsappE164}`;
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

export function getSiteUrl(): string {
  if (typeof process !== "undefined" && process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  return siteConfig.productionUrl;
}

export function getAddressLines(): string[] {
  return [siteConfig.legalName, siteConfig.location.display];
}

export const whatsappPrefill =
  "Hello LoopC — I would like to discuss a software project.";

export const companyCapabilities = [
  {
    title: "Business Software",
    description: "Ready-made software for running sales, stock, accounts and reporting.",
    icon: "layers",
    href: "/products",
  },
  {
    title: "LoopC BCS & ERP",
    description: "Business Controlling System with ERP, accounting, inventory and jewellery modules.",
    icon: "erp",
    href: "/products/bcs",
  },
  {
    title: "Custom Software",
    description: "Systems designed around workflows that off-the-shelf tools do not fit.",
    icon: "workflow",
    href: "/services/custom-software-development",
  },
  {
    title: "Web Development",
    description: "Websites and web applications that are fast, secure and easy to manage.",
    icon: "browser",
    href: "/services/web-development",
  },
  {
    title: "Mobile Development",
    description: "Android and iOS apps for customers, staff and field teams.",
    icon: "phone",
    href: "/services/mobile-app-development",
  },
  {
    title: "Technology Services",
    description: "Integrations, automation, implementation, maintenance and support.",
    icon: "plug",
    href: "/services/api-integration",
  },
] as const;

export const whyLoopc = [
  {
    title: "Business-oriented software",
    description: "We start from how your business runs — orders, stock, money and people — not from a technology wish list.",
    icon: "analytics",
  },
  {
    title: "Customisable solutions",
    description: "Use LoopC BCS as it is, configure it, or extend it with custom development where your workflow differs.",
    icon: "gears",
  },
  {
    title: "Integrated workflows",
    description: "Sales, purchase, inventory and accounts share the same data, so teams stop re-entering information.",
    icon: "workflow",
  },
  {
    title: "Modern technology",
    description: "Current web and mobile frameworks, secure authentication and cloud deployment.",
    icon: "code",
  },
  {
    title: "Web and mobile expertise",
    description: "One team for websites, web applications and Android and iOS apps.",
    icon: "phone",
  },
  {
    title: "Implementation and support",
    description: "Setup, data migration, training and ongoing maintenance after go-live.",
    icon: "support",
  },
] as const;
