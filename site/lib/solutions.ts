export type Solution = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  points: string[];
  kind: "product" | "service";
};

export const solutions: Solution[] = [
  {
    slug: "loopc-bcs",
    title: "LoopC BCS",
    summary:
      "Business Controlling System with ERP, accounting, sales and purchase, inventory, jewellery and analytics modules in one connected platform.",
    href: "/products/bcs",
    points: ["Modules share one set of data", "Editions that grow with you", "Users, roles and permissions"],
    kind: "product",
  },
  {
    slug: "jewellery-management",
    title: "Jewellery business management",
    summary: "The BCS Jewellery module: item records with metal, purity and weight, making charges, orders and tracking.",
    href: "/industries/jewellery",
    points: ["Metal, purity and weight", "Making charges", "Customer orders and item tracking"],
    kind: "product",
  },
  {
    slug: "bcs-customisation",
    title: "BCS customisation",
    summary: "Extend LoopC BCS with custom workflows, reports and integrations for your organisation.",
    href: "/contact?intent=project&service=bcs",
    points: ["Custom reports", "Workflow configuration", "Third-party integrations"],
    kind: "service",
  },
  {
    slug: "custom-business-software",
    title: "Custom business software",
    summary: "When your workflow doesn't fit standard software, we design and build the system around your business.",
    href: "/services/custom-software-development",
    points: ["Designed around your operations", "Roles, permissions and audit trails", "Room to grow without a rewrite"],
    kind: "service",
  },
  {
    slug: "web-mobile",
    title: "Web and mobile applications",
    summary: "Customer portals, internal tools, SaaS platforms and Android and iOS apps — designed, built and maintained.",
    href: "/services/web-application-development",
    points: ["Customer and employee experiences", "Android and iOS", "Secure, scalable backends"],
    kind: "service",
  },
  {
    slug: "automation-integration",
    title: "Automation and integration",
    summary: "Connect the tools you already use and remove repetitive manual work.",
    href: "/services/automation",
    points: ["Process mapping before code", "APIs, webhooks and payments", "Clear ownership of integrations"],
    kind: "service",
  },
];
