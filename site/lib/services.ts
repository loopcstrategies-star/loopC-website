export type ServiceMotif =
  | "phone"
  | "browser"
  | "app"
  | "chart"
  | "workflow"
  | "pencil"
  | "gears"
  | "plug"
  | "shield"
  | "apple"
  | "android"
  | "cloud";

export type ServiceGroup = "build" | "mobile" | "design-integrate" | "support";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  navLabel: string;
  summary: string;
  description: string;
  whoFor: string;
  includes: string[];
  outcomes: string[];
  related: string[];
  href: string;
  motif: ServiceMotif;
  group: ServiceGroup;
  /** Value used by the contact form project-type select. */
  contactService: string;
};

export const serviceGroups: { id: ServiceGroup; label: string }[] = [
  { id: "build", label: "Software & web" },
  { id: "mobile", label: "Mobile apps" },
  { id: "design-integrate", label: "Design & integration" },
  { id: "support", label: "Support" },
];

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    navLabel: "Custom Software",
    summary: "Software designed around your workflows instead of forcing your business into generic tools.",
    description:
      "Standard products assume your process looks like everyone else's. When it doesn't, we design and build the system that fits — internal management, customer portals, approvals, booking, CRM-style workflows, reporting and industry-specific tools.",
    whoFor: "Businesses whose workflows, approvals or data model do not fit off-the-shelf software.",
    includes: [
      "Internal management and workflow systems",
      "Customer and employee applications",
      "Booking, approval and CRM-style platforms",
      "Reporting and business intelligence views",
      "Discovery, design, build, test, launch and support",
    ],
    outcomes: [
      "Software that follows your process, not the other way around",
      "Less spreadsheet and chat-group operations",
      "A system you can keep improving as the business changes",
    ],
    related: ["web-application-development", "automation", "api-integration"],
    href: "/services/custom-software-development",
    motif: "workflow",
    group: "build",
    contactService: "custom-software",
  },
  {
    slug: "web-development",
    title: "Website Development",
    shortTitle: "Websites",
    navLabel: "Websites",
    summary: "Fast, SEO-ready websites designed for credibility, discovery and conversion.",
    description:
      "Your website is often the first serious look a buyer takes at your company. We build fast, SEO-ready sites that explain what you do, who you serve and how to start — with the performance and structure search engines and customers both expect.",
    whoFor: "Companies that need a credible marketing site, a product site, or a rebuild of a slow or outdated website.",
    includes: [
      "Information architecture and conversion-focused UX",
      "Responsive design across desktop, tablet and mobile",
      "SEO-ready Next.js architecture",
      "CMS integration where editors need control",
      "Analytics and form-driven lead capture",
    ],
    outcomes: [
      "A site that loads quickly and reads clearly",
      "Pages structured for search without keyword stuffing",
      "A path from visit to enquiry that feels natural",
    ],
    related: ["ui-ux-design", "web-application-development", "maintenance-support"],
    href: "/services/web-development",
    motif: "browser",
    group: "build",
    contactService: "website",
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    navLabel: "Web Applications",
    summary: "Custom portals, customer systems and operational applications in the browser.",
    description:
      "When a brochure site is not enough, we build web applications — portals, customer systems and internal tools — around your workflows, roles and data. These are products people log into every day.",
    whoFor: "Teams that need a portal, a customer system, or an operational tool in the browser.",
    includes: [
      "Role-based portals and admin dashboards",
      "Customer and employee applications",
      "Secure authentication and permissions",
      "API-backed, scalable frontends in React and Next.js",
      "Hosting, deployment and monitoring setup",
    ],
    outcomes: [
      "Software that matches how your business actually operates",
      "A product you can keep extending instead of replacing",
      "Clear ownership of code, hosting and next releases",
    ],
    related: ["saas-development", "dashboard-development", "api-integration"],
    href: "/services/web-application-development",
    motif: "app",
    group: "build",
    contactService: "web-application",
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    shortTitle: "SaaS",
    navLabel: "SaaS Platforms",
    summary: "Multi-tenant software products with subscriptions, roles and room to scale.",
    description:
      "We help founders and businesses turn a product idea into a working SaaS platform — tenant isolation, subscriptions and billing, roles and permissions, admin tooling and the infrastructure to grow.",
    whoFor: "Founders and companies launching a subscription software product.",
    includes: [
      "Multi-tenant architecture and data isolation",
      "Subscription plans, billing and payment integration",
      "Customer portal and super-admin tools",
      "Role-based access and audit trails",
      "Scalable cloud deployment",
    ],
    outcomes: [
      "A product customers can sign up for and pay for",
      "An architecture that keeps each customer's data separate",
      "Admin tools that let you run the business, not just the code",
    ],
    related: ["web-application-development", "ui-ux-design", "maintenance-support"],
    href: "/services/saas-development",
    motif: "cloud",
    group: "build",
    contactService: "saas",
  },
  {
    slug: "dashboard-development",
    title: "Business Dashboards",
    shortTitle: "Dashboards",
    navLabel: "Dashboards",
    summary: "Dashboards that turn business data into clear, current information.",
    description:
      "Leaders should not wait for a spreadsheet to know what is happening. We build dashboards that surface the numbers that matter — revenue, orders, operations, customers — with filters, reports and views designed for how your team decides.",
    whoFor: "Operators and founders who need visibility across sales, operations, inventory or customers.",
    includes: [
      "KPI boards, charts and operational views",
      "Role-based reports and saved filters",
      "Connections to existing databases and APIs",
      "Exportable reports for leadership and finance",
      "Mobile-friendly monitoring where needed",
    ],
    outcomes: [
      "One place to see what is happening in the business",
      "Fewer manual report cycles",
      "Decisions based on current data, not last week's export",
    ],
    related: ["custom-software-development", "web-application-development", "automation"],
    href: "/services/dashboard-development",
    motif: "chart",
    group: "build",
    contactService: "dashboard",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    navLabel: "Mobile Apps",
    summary: "Android and iOS apps for customers, employees and field teams.",
    description:
      "We design and build Android and iOS applications that fit how people actually work — customer apps, staff tools and field operations. Cross-platform where it saves time, native where the experience demands it.",
    whoFor: "Businesses that need a customer app, an employee app, or a field tool that works outside the office.",
    includes: [
      "Android and iOS apps with Flutter or React Native",
      "Native-quality UI, offline-friendly flows where needed",
      "Authentication, notifications and payments",
      "App Store and Google Play submission support",
      "Ongoing iteration after launch",
    ],
    outcomes: [
      "A mobile product your team and customers can actually use",
      "One codebase when it fits — native where it matters",
      "A clear path from MVP to a maintained product",
    ],
    related: ["ios-development", "android-development", "ui-ux-design"],
    href: "/services/mobile-app-development",
    motif: "phone",
    group: "mobile",
    contactService: "mobile-app",
  },
  {
    slug: "ios-development",
    title: "iOS App Development",
    shortTitle: "iOS Apps",
    navLabel: "iOS Apps",
    summary: "iPhone and iPad apps built to Apple's design and review standards.",
    description:
      "We build iOS applications that feel at home on iPhone and iPad — following Apple's interface guidelines, performing well on real devices and passing App Store review. Native Swift or cross-platform, chosen for your product, not our preference.",
    whoFor: "Businesses whose customers or teams rely on iPhone and iPad.",
    includes: [
      "iPhone and iPad interfaces following Apple guidelines",
      "Swift or cross-platform development",
      "Push notifications, in-app purchases and payments",
      "TestFlight beta distribution",
      "App Store submission and review support",
    ],
    outcomes: [
      "An app that feels native to Apple users",
      "Fewer review rejections and launch delays",
      "A maintainable codebase for future releases",
    ],
    related: ["android-development", "mobile-app-development", "ui-ux-design"],
    href: "/services/ios-development",
    motif: "apple",
    group: "mobile",
    contactService: "mobile-app",
  },
  {
    slug: "android-development",
    title: "Android App Development",
    shortTitle: "Android Apps",
    navLabel: "Android Apps",
    summary: "Android apps that work reliably across the devices your users actually own.",
    description:
      "Android users span a wide range of devices and network conditions. We build Android applications that stay responsive on mid-range phones, handle patchy connectivity and follow Material Design conventions — then ship them through Google Play.",
    whoFor: "Businesses reaching customers, staff or field teams on Android devices.",
    includes: [
      "Material Design interfaces",
      "Kotlin or cross-platform development",
      "Offline-friendly flows for field use",
      "Notifications, payments and device features",
      "Google Play publishing and release management",
    ],
    outcomes: [
      "An app that performs on real-world devices",
      "Reliable use in low-connectivity conditions",
      "A clear release process for updates",
    ],
    related: ["ios-development", "mobile-app-development", "api-integration"],
    href: "/services/android-development",
    motif: "android",
    group: "mobile",
    contactService: "mobile-app",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX",
    navLabel: "UI/UX Design",
    summary: "Research, wireframes, design systems and intuitive product experiences.",
    description:
      "Software fails when people cannot find the next step. We research the work, map the flows, and design interfaces that feel obvious — then hand a coherent system to engineering so the product stays consistent as it grows.",
    whoFor: "Teams that need product design before, or alongside, engineering — websites, apps and dashboards.",
    includes: [
      "User research and workflow mapping",
      "Wireframes and interactive prototypes",
      "Visual design for web and mobile",
      "Design systems and component libraries",
      "Handoff ready for development",
    ],
    outcomes: [
      "Fewer surprises in development",
      "Interfaces people can use without a training manual",
      "A design language that scales with new features",
    ],
    related: ["web-development", "mobile-app-development", "web-application-development"],
    href: "/services/ui-ux-design",
    motif: "pencil",
    group: "design-integrate",
    contactService: "ui-ux",
  },
  {
    slug: "api-integration",
    title: "API & Third-Party Integration",
    shortTitle: "APIs & Integrations",
    navLabel: "API Integration",
    summary: "Connect existing systems, payment platforms, third-party services and internal tools.",
    description:
      "Most businesses already have software. The problem is that it does not talk. We build APIs and integrations so payments, inventory, CRM, accounting and internal tools share data instead of forcing people to copy it.",
    whoFor: "Companies connecting existing platforms, payment gateways, or internal services.",
    includes: [
      "REST APIs and webhook-based integrations",
      "Payment, messaging and third-party services",
      "Data sync between internal and external systems",
      "Authentication and access control",
      "Documentation and handover for your team",
    ],
    outcomes: [
      "One source of truth instead of three copies",
      "Reliable connections instead of brittle exports",
      "Room to add the next system without starting over",
    ],
    related: ["automation", "custom-software-development", "web-application-development"],
    href: "/services/api-integration",
    motif: "plug",
    group: "design-integrate",
    contactService: "integration",
  },
  {
    slug: "automation",
    title: "Business Process Automation",
    shortTitle: "Automation",
    navLabel: "Automation",
    summary: "Automate repetitive processes and connect systems to reduce manual work.",
    description:
      "If a process is copied between spreadsheets, email and chat every day, it is a candidate for software. We map the work, remove the duplicate steps, and connect the systems so people spend time on exceptions — not on retyping.",
    whoFor: "Operations teams spending their day on repetitive data entry, hand-offs and status chasing.",
    includes: [
      "Process mapping and automation design",
      "Approvals, notifications and scheduled jobs",
      "Connections between existing tools",
      "Exception handling so people stay in control",
      "Measurement so you can see what improved",
    ],
    outcomes: [
      "Fewer manual hand-offs",
      "Faster cycle times on routine work",
      "A clearer audit trail of what happened and when",
    ],
    related: ["api-integration", "custom-software-development", "dashboard-development"],
    href: "/services/automation",
    motif: "gears",
    group: "design-integrate",
    contactService: "automation",
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Support",
    shortTitle: "Support",
    navLabel: "Maintenance & Support",
    summary: "Implementation, maintenance, monitoring and continued development after launch.",
    description:
      "Launch is the start of the product, not the end. We implement, monitor, fix and improve — and build the next set of features as the business changes.",
    whoFor: "Teams that want a long-term technology partner after the first release.",
    includes: [
      "Implementation and onboarding",
      "Maintenance, monitoring and incident response",
      "Performance and security improvements",
      "Feature development on a planned cadence",
      "Hosting and deployment support",
    ],
    outcomes: [
      "Software that stays current instead of going stale",
      "A partner who already knows the product",
      "Room to grow without a new vendor search each year",
    ],
    related: ["custom-software-development", "web-application-development", "mobile-app-development"],
    href: "/services/maintenance-support",
    motif: "shield",
    group: "support",
    contactService: "support",
  },
];

/** Older service URLs and CMS slugs mapped to the current service slugs. */
export const serviceSlugAliases: Record<string, string> = {
  "custom-software": "custom-software-development",
  "web-applications": "web-application-development",
  "mobile-applications": "mobile-app-development",
  "saas-applications": "saas-development",
  "business-dashboards": "dashboard-development",
  "ui-ux": "ui-ux-design",
  "api-integrations": "api-integration",
  "business-automation": "automation",
  "support-growth": "maintenance-support",
};

export const footerServiceLinks = services
  .filter((service) => service.slug !== "dashboard-development")
  .slice(0, 8)
  .map((service) => ({ href: service.href, label: service.navLabel }));

export function getService(slug: string): Service | undefined {
  const canonical = serviceSlugAliases[slug] ?? slug;
  return services.find((service) => service.slug === canonical);
}

export function getRelatedServices(slug: string): Service[] {
  const current = getService(slug);
  if (!current) return [];
  return current.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((service): service is Service => Boolean(service));
}
