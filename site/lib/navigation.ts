import { bcsModuleHref, bcsModules, bcsProduct } from "@/lib/bcs";
import { getErpPublicUrl } from "@/lib/erp-api";
import { industries } from "@/lib/industries";
import { serviceGroups, services } from "@/lib/services";

export type NavItem = {
  href: string;
  label: string;
  external?: boolean;
};

export type MegaLink = NavItem & { description?: string };

export type MegaColumn = { title: string; links: MegaLink[] };

export type MainNavEntry = {
  href: string;
  label: string;
  /** Present when the item opens a mega menu. */
  columns?: MegaColumn[];
  feature?: { title: string; description: string; href: string; cta: string };
};

export const mainNav: MainNavEntry[] = [
  {
    href: "/products",
    label: "Products",
    columns: [
      {
        title: "LoopC BCS modules",
        links: bcsModules.map((module) => ({
          href: bcsModuleHref(module.slug),
          label: module.name,
          description: module.summary,
        })),
      },
    ],
    feature: {
      title: bcsProduct.name,
      description: "Business Controlling System — one platform for operations, finance and stock.",
      href: bcsProduct.href,
      cta: "Explore BCS",
    },
  },
  { href: "/solutions", label: "Solutions" },
  {
    href: "/services",
    label: "Services",
    columns: serviceGroups.map((group) => ({
      title: group.label,
      links: services
        .filter((service) => service.group === group.id)
        .map((service) => ({ href: service.href, label: service.navLabel, description: service.summary })),
    })),
  },
  {
    href: "/industries",
    label: "Industries",
    columns: [
      {
        title: "Industries",
        links: industries.map((industry) => ({
          href: `/industries/${industry.slug}`,
          label: industry.title,
        })),
      },
    ],
    feature: {
      title: "Jewellery businesses",
      description: "Item, metal, purity and making-charge management inside LoopC BCS.",
      href: "/industries/jewellery",
      cta: "See jewellery solution",
    },
  },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function getDemoCta(): NavItem {
  return { href: "/contact?intent=demo", label: "Book a Demo" };
}

export function getProjectCta(): NavItem {
  return { href: "/contact?intent=project", label: "Discuss Your Project" };
}

export function getExploreBcsCta(): NavItem {
  return { href: bcsProduct.href, label: "Explore LoopC BCS" };
}

export function getBuildSoftwareCta(): NavItem {
  return { href: "/services", label: "Build Your Software" };
}

export function getLoginNav(): NavItem {
  return {
    href: `${getErpPublicUrl()}/login`,
    label: "Customer Login",
    external: true,
  };
}

export const footerProduct: NavItem[] = [
  { href: "/products/bcs", label: "LoopC BCS" },
  ...bcsModules.map((module) => ({ href: bcsModuleHref(module.slug), label: module.shortName })),
  { href: "/pricing", label: "Pricing" },
];

export const footerServices: NavItem[] = services
  .filter((service) => service.slug !== "dashboard-development")
  .slice(0, 8)
  .map((service) => ({ href: service.href, label: service.navLabel }));

export const footerCompany: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/process", label: "Our Process" },
  { href: "/work", label: "Case Studies" },
  { href: "/industries", label: "Industries" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const footerLegal: NavItem[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/brochure", label: "Brochure" },
];
