import type { Metadata } from "next";
import type { Industry } from "@/lib/industries";
import type { Project } from "@/lib/projects";
import type { Service } from "@/lib/services";
import { getPublishedEmail, getSiteUrl, isPublished, siteConfig } from "@/lib/site-config";

export const defaultSiteTitle =
  "LoopC | Business Software, LoopC BCS & Custom Software Development";

export const defaultSiteDescription =
  "LoopC builds business software and digital products: LoopC BCS (Business Controlling System) with ERP, accounting, inventory and jewellery modules, plus custom software, web and mobile app development.";

export const homePageTitle = defaultSiteTitle;

export const homePageDescription = defaultSiteDescription;

export const openGraphTitle = "LoopC — Technology that moves your business forward";

export const openGraphDescription = defaultSiteDescription;

/** Unique SEO copy for static public marketing pages. */
export const pageSeo = {
  home: {
    title: homePageTitle,
    description: homePageDescription,
  },
  about: {
    title: "About LoopC | Business Software & Technology Company",
    description:
      "LoopC is a software products and technology company building LoopC BCS and custom web, mobile and business software for growing companies.",
  },
  products: {
    title: "Products | LoopC BCS Business Software",
    description:
      "LoopC's business software products: LoopC BCS, the Business Controlling System with ERP, accounting, sales and purchase, inventory, jewellery and analytics modules.",
  },
  bcs: {
    title: "LoopC BCS | Business Controlling System & ERP Software",
    description:
      "LoopC BCS is a business controlling system with ERP, accounting, sales and purchase, inventory, jewellery business management and analytics in one connected platform.",
  },
  services: {
    title: "Software Development Services | Web, Mobile & Custom Software | LoopC",
    description:
      "Custom software, website, web application, Android, iOS and SaaS development, UI/UX design, API integration, automation and maintenance from LoopC.",
  },
  pricing: {
    title: "LoopC BCS Pricing | Editions and Plans",
    description:
      "LoopC BCS editions in INR — choose the plan that fits your business today and upgrade as you grow. Enterprise pricing for custom requirements.",
  },
  contact: {
    title: "Contact LoopC | Book a Demo or Discuss Your Project",
    description:
      "Book a LoopC BCS demo, discuss a custom software, web or mobile project, or request support from LoopC.",
  },
  solutions: {
    title: "Business Software Solutions | LoopC",
    description:
      "Ready-made business software with LoopC BCS, custom development and integrations that replace disconnected tools with systems that fit how you work.",
  },
  work: {
    title: "Case Studies | LoopC",
    description: "Real products LoopC has designed, built and continues to run — the challenge, approach and technology.",
  },
  industries: {
    title: "Industries | Business Software for Jewellery, Retail, Trading & More | LoopC",
    description:
      "LoopC BCS and custom software for jewellery, retail, wholesale, trading, distribution, manufacturing, logistics, healthcare, education and professional services.",
  },
  process: {
    title: "Our Process | Discover, Design, Develop, Deploy | LoopC",
    description:
      "How LoopC delivers software: discovery, design, development and deployment with ongoing support — for BCS implementations and custom projects.",
  },
  faq: {
    title: "FAQ | LoopC BCS and Software Development",
    description: "Answers to common questions about LoopC BCS, custom software development, pricing, implementation and support.",
  },
  resources: {
    title: "Resources | Guides, Articles and Documentation | LoopC",
    description: "Articles, FAQs, the company brochure and product information from LoopC.",
  },
  privacy: {
    title: "Privacy Policy | LoopC",
    description:
      "How LoopC Business Strategies collects, uses and protects information when you use our website and related services.",
  },
  terms: {
    title: "Terms of Use | LoopC",
    description: "Terms that govern use of the LoopC Business Strategies website and related public marketing materials.",
  },
  brochure: {
    title: "Company Brochure | LoopC",
    description: "Overview of LoopC BCS and LoopC software development services — a print-friendly brochure.",
  },
  blog: {
    title: "Blog | LoopC",
    description: "Articles on business software, BCS, custom development and operations — published by LoopC.",
  },
  cookies: {
    title: "Cookie Policy | LoopC",
    description: "How LoopC Business Strategies uses cookies and similar technologies on the public website.",
  },
} as const;

export const sitemapPaths = [
  "/",
  "/products",
  "/products/bcs",
  "/services",
  "/solutions",
  "/industries",
  "/about",
  "/process",
  "/pricing",
  "/work",
  "/resources",
  "/faq",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/brochure",
] as const;

export function getAbsoluteUrl(path: string): string {
  const base = getSiteUrl().replace(/\/$/, "");
  return path === "/" ? base : `${base}${path}`;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  index?: boolean;
}): Metadata {
  const url = getAbsoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: openGraphTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function getOrganizationSchema() {
  const email = getPublishedEmail();
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    name: siteConfig.legalName,
    legalName: siteConfig.legalName,
    url: getSiteUrl(),
    logo: getAbsoluteUrl("/brand/loopc-logo-light-bg.png"),
    image: getAbsoluteUrl("/brand/loopc-symbol.png"),
    description: siteConfig.description,
    areaServed: {
      "@type": "City",
      name: "Chennai",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.countryCode,
      streetAddress: siteConfig.location.area,
    },
  };

  if (email) schema.email = email;
  if (isPublished(siteConfig.phoneTel)) schema.telephone = siteConfig.phoneTel;

  const sameAs = Object.values(siteConfig.social).filter(isPublished);
  if (sameAs.length) schema.sameAs = sameAs;

  return schema;
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: getSiteUrl(),
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
  };
}

export function getServiceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: getAbsoluteUrl(service.href),
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
    areaServed: {
      "@type": "City",
      name: "Chennai",
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.path),
    })),
  };
}

export function getFaqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema(post: {
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  authorName?: string | null;
  publishedAt?: string | null;
  featuredImageUrl?: string | null;
}) {
  const url = getAbsoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || post.title,
    url,
    mainEntityOfPage: url,
    datePublished: post.publishedAt || undefined,
    author: {
      "@type": "Person",
      name: post.authorName || siteConfig.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
    image: post.featuredImageUrl || getAbsoluteUrl("/opengraph-image"),
  };
}

/** Product schema for LoopC BCS — no ratings, and a price only when the catalogue provides one. */
export function getSoftwareApplicationSchema({
  name = "LoopC BCS",
  description = pageSeo.bcs.description,
  path = "/products/bcs",
  lowPriceInr,
}: {
  name?: string;
  description?: string;
  path?: string;
  lowPriceInr?: number | null;
} = {}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Business Controlling System / ERP",
    operatingSystem: "Web",
    description,
    url: getAbsoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: getSiteUrl(),
    },
  };
  if (lowPriceInr && lowPriceInr > 0) {
    schema.offers = {
      "@type": "Offer",
      url: getAbsoluteUrl("/pricing"),
      price: lowPriceInr,
      priceCurrency: "INR",
    };
  }
  return schema;
}

export function getIndustryDescription(industry: Industry): string {
  const offer =
    industry.fit === "custom"
      ? "custom software development"
      : industry.fit === "bcs"
        ? "LoopC BCS business software"
        : "LoopC BCS and custom software";
  return `${industry.summary} LoopC provides ${offer} for ${industry.title.toLowerCase()} businesses.`;
}

export function getProjectDescription(project: Project): string {
  return project.summary;
}
