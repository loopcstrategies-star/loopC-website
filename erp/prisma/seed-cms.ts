import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

/*
 * Starter website content for a fresh database.
 * Create-only: existing rows are never overwritten or deleted, so re-running this
 * script cannot undo edits made in Admin → Website.
 */

async function upsertPage(slug: string, title: string, sections: Array<{
  key: string;
  title?: string;
  subtitle?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sortOrder?: number;
  contentJson?: object;
}>) {
  const page = await prisma.websitePage.upsert({
    where: { slug },
    create: { slug, title, status: "published" },
    update: {},
  });

  for (const s of sections) {
    await prisma.websiteSection.upsert({
      where: { pageId_key: { pageId: page.id, key: s.key } },
      create: {
        pageId: page.id,
        key: s.key,
        title: s.title,
        subtitle: s.subtitle,
        body: s.body,
        ctaLabel: s.ctaLabel,
        ctaHref: s.ctaHref,
        sortOrder: s.sortOrder ?? 0,
        contentJson: s.contentJson,
        isVisible: true,
      },
      update: {},
    });
  }

  await prisma.seoMetadata.upsert({
    where: { pageSlug: slug },
    create: {
      pageSlug: slug,
      pageId: page.id,
      title: `${title} | LoopC Business Strategies`,
      description:
        sections[0]?.subtitle || sections[0]?.body || sections[0]?.title || title,
      robots: "index,follow",
    },
    update: {},
  });

  return page;
}

async function main() {
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      siteName: "LoopC Business Strategies",
      tagline: "Technology that moves your business forward.",
      email: "business@loopcstrategies.com",
      address: "OMR, Chennai, Tamil Nadu, India",
      footerText: "© LoopC Business Strategies. Business software. Enterprise solutions. Digital products.",
      navJson: [
        { href: "/products/bcs", label: "LoopC BCS" },
        { href: "/services", label: "Services" },
        { href: "/about", label: "About" },
        { href: "/pricing", label: "Pricing" },
        { href: "/contact", label: "Contact" },
      ],
    },
    update: {},
  });

  await upsertPage("home", "Home", [
    {
      key: "hero",
      title: "Software Solutions for Every Business. Built for What's Next.",
      subtitle:
        "From powerful business management systems and industry-specific solutions to custom websites, web applications and mobile apps, LoopC helps businesses simplify operations and accelerate growth.",
      ctaLabel: "Explore LoopC BCS",
      ctaHref: "/products/bcs",
      sortOrder: 1,
      contentJson: {
        secondaryCtaLabel: "Build Your Software",
        secondaryCtaHref: "/services",
      },
    },
    {
      key: "cta",
      title: "Let's Build Something That Moves Your Business Forward.",
      subtitle: "Book a LoopC BCS demo or tell us about the software you want to build. We'll help you find the right path.",
      ctaLabel: "Discuss Your Project",
      ctaHref: "/contact?intent=project",
      sortOrder: 90,
    },
  ]);

  await upsertPage("about", "About", [
    {
      key: "hero",
      title: "We Build Technology Around the Way Businesses Work.",
      subtitle: "We are a technology team focused on creating practical, scalable and user-friendly digital products that help businesses operate better.",
      sortOrder: 1,
    },
    {
      key: "story",
      title: "From Business Problems to Digital Solutions",
      body: "Businesses often operate across spreadsheets, disconnected tools, manual processes and multiple systems. We believe technology should simplify that complexity.\n\nOur approach is simple: understand the problem, design the right experience, build reliable technology and continue improving it as the business grows.",
      sortOrder: 2,
    },
  ]);

  await upsertPage("solutions", "Solutions", [
    {
      key: "hero",
      title: "Ready-made software, custom development, or both.",
      subtitle:
        "Start with LoopC BCS when your needs match a business platform. Choose custom development when your workflow needs something built around it.",
      sortOrder: 1,
    },
  ]);

  await upsertPage("industries", "Industries", [
    {
      key: "hero",
      title: "Software shaped by how your industry works.",
      subtitle:
        "Each industry page shows what is ready-made in LoopC BCS and where we build custom software instead.",
      sortOrder: 1,
    },
  ]);

  // Slug "erp" is kept for compatibility; it feeds the intro of /products/bcs.
  await upsertPage("erp", "LoopC BCS", [
    {
      key: "intro",
      title: "Complete Business Visibility. Better Business Control.",
      subtitle:
        "LoopC BCS (Business Controlling System) brings ERP, accounting, sales and purchase, inventory, jewellery business management and analytics together in one connected platform.",
      ctaLabel: "Book a BCS Demo",
      ctaHref: "/contact?intent=demo&service=bcs",
      sortOrder: 1,
    },
  ]);

  const services = [
    {
      slug: "web-applications",
      name: "Web Application Development",
      summary: "Custom portals, customer systems and operational applications built around your workflows.",
      description: "Build scalable and high-performance web applications designed for your customers, teams and business operations.",
      sortOrder: 1,
      ctaHref: "/contact?intent=project&service=web-application",
      ctaLabel: "Start a web project",
      featuresJson: ["Customer portals", "Internal tools", "Admin dashboards", "Role-based access"],
    },
    {
      slug: "mobile-applications",
      name: "Mobile App Development",
      summary: "Android and iOS apps for customers, staff and field teams.",
      description: "Create modern mobile experiences that connect your customers, employees and business processes.",
      sortOrder: 2,
      ctaHref: "/contact?intent=project&service=mobile-app",
      ctaLabel: "Build a mobile app",
      featuresJson: ["Android", "iOS", "Cross-platform apps", "Business apps", "Customer apps"],
    },
    {
      slug: "saas-applications",
      name: "SaaS Development",
      summary: "Multi-tenant software products with subscriptions, roles and reporting.",
      description: "Multi-tenant SaaS architecture with subscription billing, user management and scalable cloud infrastructure.",
      sortOrder: 3,
      ctaHref: "/contact?intent=project&service=saas",
      ctaLabel: "Build a SaaS product",
      featuresJson: ["Multi-tenant architecture", "Subscription billing", "User management", "Scalable infrastructure"],
    },
    {
      slug: "business-dashboards",
      name: "Dashboard Development",
      summary: "Interactive dashboards that turn business data into clear decisions.",
      description: "Operational dashboards and analytics built for business decision-making.",
      sortOrder: 4,
      ctaHref: "/contact?intent=project&service=dashboard",
      ctaLabel: "Build a dashboard",
      featuresJson: ["Live data", "Interactive charts", "Custom KPIs", "Mobile-ready"],
    },
    {
      slug: "custom-software",
      name: "Custom Software Development",
      summary: "Software designed specifically around your company's processes and requirements.",
      description: "Build software around your business workflows instead of forcing your business into generic software.",
      sortOrder: 5,
      ctaHref: "/contact?intent=project&service=custom-software",
      ctaLabel: "Discuss your requirements",
      featuresJson: ["Business management systems", "Internal tools", "Workflow systems", "Operations platforms"],
    },
    {
      slug: "ui-ux-design",
      name: "UI/UX Design",
      summary: "Simple, intuitive and modern interfaces designed around real users.",
      description: "Design intuitive digital experiences that make complex products simple to understand and easy to use.",
      sortOrder: 7,
      ctaHref: "/contact?intent=project&service=ui-ux",
      ctaLabel: "Start with design",
      featuresJson: ["User research", "Wireframes", "UI design", "Design systems", "Prototypes"],
    },
    {
      slug: "api-integrations",
      name: "API Integration",
      summary: "Connect applications, services and business workflows through reliable APIs.",
      description: "Connect your applications, services and business workflows with reliable APIs and integrations.",
      sortOrder: 8,
      ctaHref: "/contact?intent=project&service=integration",
      ctaLabel: "Discuss integrations",
      featuresJson: ["REST APIs", "Payment integrations", "CRM integrations", "Data sync"],
    },
    {
      slug: "automation",
      name: "Business Automation",
      summary: "Reduce repetitive work and improve efficiency with business automation.",
      description: "Reduce repetitive manual work and improve operational efficiency through digital workflows.",
      sortOrder: 9,
      ctaHref: "/contact?intent=project&service=automation",
      ctaLabel: "Automate your workflows",
      featuresJson: ["Workflow automation", "Document processing", "Scheduled jobs", "Business process integration"],
    },
  ];

  for (const svc of services) {
    await prisma.cmsService.upsert({
      where: { slug: svc.slug },
      create: { ...svc, isActive: true },
      update: {},
    });
  }

  const faqCount = await prisma.faqItem.count({ where: { pageSlug: "faq" } });
  if (faqCount === 0) {
    const faqs = [
      {
        question: "How do I get access to LoopC BCS?",
        answer: "Choose a plan on our Pricing page, complete signup, and pay via our secure payment gateway. Once payment is confirmed, your LoopC BCS access is activated.",
      },
      {
        question: "Can I change my plan later?",
        answer: "Yes. You can upgrade immediately (prorated) or schedule a downgrade for the next billing cycle. Contact support or manage from your billing settings.",
      },
      {
        question: "Is there a free trial?",
        answer: "Eligible plans include a free trial period. You will only be charged at the end of the trial if you choose to continue.",
      },
      {
        question: "What payment methods are accepted?",
        answer: "We accept major cards and UPI through our secure payment gateway (Razorpay). Payments are processed in INR.",
      },
      {
        question: "Is my business data secure?",
        answer: "Each company's data is isolated, access is controlled by role-based permissions, and data is stored in a secure cloud database.",
      },
    ];
    await prisma.faqItem.createMany({
      data: faqs.map((f, i) => ({ ...f, pageSlug: "faq", sortOrder: i + 1, isActive: true })),
    });
  }

  // Entitlement keys used by plans for the LoopC BCS application.
  const modules = [
    { key: "accounting", name: "Accounting", path: "external:accounting" },
    { key: "invoicing", name: "Invoicing", path: "external:invoicing" },
    { key: "inventory", name: "Inventory", path: "external:inventory" },
    { key: "crm", name: "CRM", path: "external:crm" },
    { key: "reports", name: "Reports", path: "external:reports" },
    { key: "hr", name: "HR", path: "external:hr" },
    { key: "payroll", name: "Payroll", path: "external:payroll" },
    { key: "api", name: "API", path: "external:api" },
  ];

  for (const [i, m] of modules.entries()) {
    await prisma.erpModule.upsert({
      where: { key: m.key },
      create: { ...m, sortOrder: i + 1, isActive: true },
      update: {},
    });
  }

  await prisma.emailTemplate.upsert({
    where: { key: "contact_enquiry" },
    create: {
      key: "contact_enquiry",
      subject: "New LoopC website enquiry",
      bodyHtml:
        "<p>A new contact enquiry was submitted on the marketing website.</p><p>Review it in Admin → Website CMS → Contacts.</p>",
    },
    update: {},
  });

  console.log("CMS seed complete (create-only; existing content untouched).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
