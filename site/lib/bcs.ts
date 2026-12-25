/**
 * LoopC BCS (Business Controlling System) product catalogue.
 * Modules listed here are confirmed as available by LoopC. Capability lists describe
 * what each module covers; exact availability can vary by edition and deployment.
 */

export type BcsModuleIcon = "erp" | "accounting" | "sales" | "inventory" | "jewellery" | "analytics";

export type BcsModule = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  description: string;
  icon: BcsModuleIcon;
  capabilities: { title: string; items: string[] }[];
  outcomes: string[];
  idealFor: string[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
};

export const bcsProduct = {
  name: "LoopC BCS",
  fullName: "LoopC BCS — Business Controlling System",
  tagline: "Complete Business Visibility. Better Business Control.",
  summary:
    "LoopC BCS brings business management, financial information and operational workflows together in one connected platform.",
  description:
    "BCS is LoopC's business software platform. ERP, accounting, sales and purchase, inventory, jewellery business management and analytics work as modules of one system — so your numbers, stock and transactions stay connected instead of living in separate tools.",
  href: "/products/bcs",
  demoHref: "/contact?intent=demo&service=bcs",
} as const;

export const bcsModules: BcsModule[] = [
  {
    slug: "erp",
    name: "ERP Management",
    shortName: "ERP",
    tagline: "Run day-to-day operations from one system.",
    summary: "Operational workflows, business records and processes managed in one place.",
    description:
      "The ERP module is the operational backbone of LoopC BCS. It keeps business records, departments and everyday processes in one connected system, so teams work from the same information instead of separate spreadsheets.",
    icon: "erp",
    capabilities: [
      { title: "Operations", items: ["Operational workflows", "Business records", "Process tracking"] },
      { title: "Organisation", items: ["Department management", "Branches and locations", "Users and roles"] },
      { title: "Control", items: ["Approvals", "Audit history", "Role-based permissions"] },
    ],
    outcomes: [
      "One source of truth for business records",
      "Fewer hand-offs between disconnected tools",
      "Clear ownership of each process step",
    ],
    idealFor: ["Growing SMEs", "Multi-branch businesses", "Trading and distribution companies"],
    related: ["accounting", "inventory", "analytics"],
    seoTitle: "ERP Software for Business Operations | LoopC BCS",
    seoDescription:
      "ERP management inside LoopC BCS: operational workflows, business records, departments and processes in one connected business controlling system.",
  },
  {
    slug: "accounting",
    name: "Accounting & Finance",
    shortName: "Accounting",
    tagline: "Financial records connected to every transaction.",
    summary: "Accounts, ledgers, journals and financial reports linked to daily business activity.",
    description:
      "Accounting in LoopC BCS is connected to sales, purchase and inventory, so financial records reflect what actually happened in the business. Teams manage accounts, ledgers and journals and produce financial reports from the same data.",
    icon: "accounting",
    capabilities: [
      { title: "Books", items: ["Chart of accounts", "Ledgers", "Journals and transactions"] },
      { title: "Receivables & payables", items: ["Outstanding receivables", "Payables tracking", "Payment records"] },
      { title: "Reporting", items: ["Financial summaries", "Period reports", "Export for review"] },
    ],
    outcomes: [
      "Books that match operational activity",
      "Clear view of receivables and payables",
      "Less manual re-entry between systems",
    ],
    idealFor: ["Finance and accounts teams", "Owner-managed businesses", "Retail and trading companies"],
    related: ["sales-purchase", "analytics", "erp"],
    seoTitle: "Accounting Software for Business | LoopC BCS",
    seoDescription:
      "Accounting and finance in LoopC BCS: accounts, ledgers, journals, receivables, payables and financial reports connected to sales, purchase and inventory.",
  },
  {
    slug: "sales-purchase",
    name: "Sales & Purchase",
    shortName: "Sales & Purchase",
    tagline: "From quotation to payment — and from supplier to stock.",
    summary: "Quotations, orders, invoices, customers, suppliers, bills and payment tracking.",
    description:
      "The Sales & Purchase module manages both sides of trade. Sales teams move from quotation to order, invoice and payment, while purchasing tracks suppliers, purchase orders and bills — all connected to inventory and accounts.",
    icon: "sales",
    capabilities: [
      { title: "Sales", items: ["Quotations", "Sales orders", "Invoices", "Customer records", "Payment tracking"] },
      { title: "Purchase", items: ["Purchase orders", "Supplier records", "Bills", "Supplier payments"] },
      { title: "Connected", items: ["Stock updates from transactions", "Postings to accounts", "Outstanding follow-up"] },
    ],
    outcomes: [
      "Faster order-to-invoice cycle",
      "Customer and supplier history in one place",
      "Outstanding amounts visible to the right people",
    ],
    idealFor: ["Trading and wholesale", "Retail businesses", "Distributors"],
    related: ["inventory", "accounting", "analytics"],
    seoTitle: "Sales and Purchase Management Software | LoopC BCS",
    seoDescription:
      "Sales and purchase management in LoopC BCS: quotations, orders, invoices, customers, suppliers, bills and payment tracking connected to inventory and accounts.",
  },
  {
    slug: "inventory",
    name: "Inventory Management",
    shortName: "Inventory",
    tagline: "Know what you hold, where it is and what it is worth.",
    summary: "Products, stock levels, transfers, warehouses and stock reports.",
    description:
      "Inventory in LoopC BCS tracks products and stock across locations. Stock moves with sales, purchases and transfers, so the numbers your team sees match what is on the shelf.",
    icon: "inventory",
    capabilities: [
      { title: "Products", items: ["Product catalogue", "Units and categories", "Item-level tracking"] },
      { title: "Stock", items: ["Stock levels", "Transfers between locations", "Warehouses and branches"] },
      { title: "Reports", items: ["Stock reports", "Movement history", "Low-stock visibility"] },
    ],
    outcomes: [
      "Stock figures that match the floor",
      "Fewer stock-outs and over-orders",
      "Movement history for every item",
    ],
    idealFor: ["Retail and wholesale", "Distribution", "Manufacturing and trading"],
    related: ["sales-purchase", "jewellery", "analytics"],
    seoTitle: "Inventory Management Software | LoopC BCS",
    seoDescription:
      "Inventory management in LoopC BCS: products, stock levels, transfers, warehouses and stock reports connected to sales, purchase and accounts.",
  },
  {
    slug: "jewellery",
    name: "Jewellery Business Management",
    shortName: "Jewellery",
    tagline: "Built for how jewellery businesses actually trade.",
    summary: "Jewellery items, metal and purity, weight, making charges, orders and item tracking.",
    description:
      "The Jewellery module adapts LoopC BCS to jewellery retail and wholesale. It records items with metal, purity and weight details, handles making charges, and connects jewellery purchases, sales and customer orders to inventory and accounts.",
    icon: "jewellery",
    capabilities: [
      { title: "Items", items: ["Jewellery item records", "Gold and metal details", "Purity and weight"] },
      { title: "Trade", items: ["Making charges", "Jewellery purchases", "Jewellery sales", "Customer orders"] },
      { title: "Tracking", items: ["Item tracking", "Stock by metal and category", "Connected accounts"] },
    ],
    outcomes: [
      "Accurate item records with weight and purity",
      "Making charges applied consistently",
      "Customer orders tracked from booking to delivery",
    ],
    idealFor: ["Jewellery retailers", "Jewellery wholesalers", "Gold and silver traders"],
    related: ["inventory", "sales-purchase", "accounting"],
    seoTitle: "Jewellery ERP Software | Jewellery Business Management | LoopC BCS",
    seoDescription:
      "Jewellery business management in LoopC BCS: item records with metal, purity and weight, making charges, purchases, sales, customer orders and item tracking.",
  },
  {
    slug: "analytics",
    name: "Reports & Analytics",
    shortName: "Analytics",
    tagline: "See business performance without building a spreadsheet.",
    summary: "Financial summaries, operational reports, period comparisons and exports.",
    description:
      "Reports & Analytics turns the data already in LoopC BCS into business visibility. Owners and managers review financial summaries, operational reports and period comparisons, and export them when they need to share.",
    icon: "analytics",
    capabilities: [
      { title: "Dashboards", items: ["Revenue and expenses overview", "Sales performance", "Receivables and payables"] },
      { title: "Reports", items: ["Financial summaries", "Operational reports", "Stock and sales reports"] },
      { title: "Analysis", items: ["Period comparisons", "Filters by branch and period", "Export"] },
    ],
    outcomes: [
      "Business performance visible at a glance",
      "Fewer manual report cycles",
      "Decisions based on current data",
    ],
    idealFor: ["Owners and directors", "Finance teams", "Branch managers"],
    related: ["accounting", "sales-purchase", "erp"],
    seoTitle: "Business Reporting and Analytics Software | LoopC BCS",
    seoDescription:
      "Reports and analytics in LoopC BCS: financial summaries, operational reports, period comparisons and exports from one business controlling system.",
  },
];

export function getBcsModule(slug: string): BcsModule | undefined {
  return bcsModules.find((module) => module.slug === slug);
}

export function bcsModuleHref(slug: string): string {
  return `/products/bcs/${slug}`;
}

/** CMS copy written before the BCS rename still says "LoopC ERP"; ERP is now a BCS module. */
export function toBcsBrand(text: string): string {
  return text.replace(/LoopC ERP/g, "LoopC BCS").replace(/your ERP workspace/g, "your BCS workspace");
}

export const bcsFaqs = [
  {
    q: "What is LoopC BCS?",
    a: "LoopC BCS (Business Controlling System) is LoopC's business software platform. It combines ERP, accounting, sales and purchase, inventory, jewellery business management and analytics as modules of one connected system.",
  },
  {
    q: "Is ERP a separate product?",
    a: "No. ERP Management is one module of LoopC BCS. It works together with the accounting, inventory, sales and purchase, and analytics modules.",
  },
  {
    q: "Do I need every module?",
    a: "No. Module availability depends on your edition and business needs. We recommend a configuration during the demo.",
  },
  {
    q: "Is there a jewellery-specific version?",
    a: "Yes. The Jewellery Business Management module adds item records with metal, purity and weight, making charges, and jewellery-specific sales, purchases and customer orders.",
  },
  {
    q: "Can LoopC customise BCS for our workflow?",
    a: "Yes. Where a workflow is not covered by the standard modules, our custom software team can extend BCS or build connected tools around it.",
  },
  {
    q: "How do I see BCS in action?",
    a: "Book a demo. We walk through the modules that matter to your business using your own workflow as the example.",
  },
];
