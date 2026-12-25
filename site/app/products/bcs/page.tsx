import type { Metadata } from "next";
import Link from "next/link";
import { BcsPreview } from "@/components/bcs/bcs-preview";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IllustrationNote, Section, SectionIntro } from "@/components/ui/section";
import { bcsFaqs, bcsModuleHref, bcsModules, bcsProduct, toBcsBrand } from "@/lib/bcs";
import {
  type ErpFaqItem,
  type ErpPlan,
  type ErpWebsitePage,
  erpFetch,
  formatInrFromPaise,
  getErpPublicUrl,
  sectionByKey,
} from "@/lib/erp-api";
import { industries } from "@/lib/industries";
import {
  getBreadcrumbSchema,
  getFaqPageSchema,
  getSoftwareApplicationSchema,
  pageMetadata,
  pageSeo,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.bcs.title,
  description: pageSeo.bcs.description,
  path: "/products/bcs",
});

type PagePayload = { page: ErpWebsitePage };
type FaqPayload = { faqs: ErpFaqItem[] };
type PlansPayload = { plans: ErpPlan[] };

/* Pre-BCS seed copy for the CMS "erp" page; treated as unset. */
const LEGACY_INTRO_TITLES = new Set(["One Powerful ERP for Your Entire Business", "One Powerful ERP for Your Entire Business."]);

const featureLabels: Record<string, string> = {
  accounting: "Accounting",
  invoicing: "Sales & invoicing",
  inventory: "Inventory",
  crm: "Customers",
  reports_basic: "Basic reports",
  reports: "Reports",
  reports_advanced: "Advanced analytics",
  hr: "HR",
  payroll: "Payroll",
  api: "API access",
};

const securityPoints = [
  { title: "Users, roles and permissions", description: "Give each person access to the modules and actions their role needs.", icon: "users" },
  { title: "Branch-level control", description: "Separate data and access by branch or location where your business needs it.", icon: "erp" },
  { title: "Audit history", description: "Track who changed what and when for important records.", icon: "book" },
  { title: "Secure cloud access", description: "Encrypted connections and server-side permission checks.", icon: "lock" },
];

const integrationPoints = [
  { title: "Data export", description: "Export reports and records for review, audit or other tools." },
  { title: "API access", description: "Available on selected editions for connecting your own systems." },
  { title: "Custom integrations", description: "Payment gateways, e-commerce and third-party systems — built by LoopC's integration team." },
];

export default async function BcsPage() {
  const [pageData, faqData, plansData] = await Promise.all([
    erpFetch<PagePayload>("/api/public/pages/erp"),
    erpFetch<FaqPayload>("/api/public/faqs?pageSlug=faq"),
    erpFetch<PlansPayload>("/api/public/plans"),
  ]);

  const intro = sectionByKey(pageData?.page?.sections, "intro");
  const cmsIntro = intro?.title && !LEGACY_INTRO_TITLES.has(intro.title.trim()) ? intro : undefined;

  const cmsFaqs = (faqData?.faqs ?? []).map((faq) => ({ q: toBcsBrand(faq.question), a: toBcsBrand(faq.answer) }));
  const faqs = [...bcsFaqs, ...cmsFaqs.filter((faq) => !bcsFaqs.some((item) => item.q === faq.q))];

  const plans = (plansData?.plans ?? []).filter((plan) => plan.isActive !== false).slice(0, 4);
  const lowestPrice = plans
    .map((plan) => plan.monthlyPriceInr)
    .filter((price): price is number => typeof price === "number" && price > 0)
    .sort((a, b) => a - b)[0];
  const portal = getErpPublicUrl();

  const bcsIndustries = industries.filter((industry) => industry.fit !== "custom");

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "LoopC BCS", path: "/products/bcs" },
        ])}
      />
      <JsonLd data={getSoftwareApplicationSchema({ lowPriceInr: lowestPrice ? lowestPrice / 100 : null })} />
      <JsonLd data={getFaqPageSchema(faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />

      {/* 1 — Hero */}
      <section className="on-dark relative overflow-hidden bg-[var(--dark)] text-white" aria-labelledby="bcs-title">
        <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
              <Link href="/products" className="hover:text-white">
                Products
              </Link>{" "}
              / <span className="text-slate-200">LoopC BCS</span>
            </nav>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#5cc8ff]">{bcsProduct.fullName}</p>
            <h1 id="bcs-title" className="type-display mt-4 text-white">
              {cmsIntro?.title || bcsProduct.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {cmsIntro?.subtitle || bcsProduct.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={bcsProduct.demoHref} size="lg" arrow>
                Book a BCS Demo
              </ButtonLink>
              <ButtonLink href="#editions" size="lg" variant="outline-dark">
                View editions
              </ButtonLink>
            </div>
          </div>
          {/* 2 — Dashboard demonstration */}
          <div>
            <BcsPreview />
            <IllustrationNote light />
          </div>
        </div>
      </section>

      {/* 3 — Module architecture */}
      <Section tone="white" labelledBy="architecture-title" id="modules">
        <SectionIntro
          id="architecture-title"
          eyebrow="Module architecture"
          title="ERP is one part of a connected system."
          description="Every BCS module shares the same customers, suppliers, items and accounts. A sale updates stock and accounts; reports draw from all of it."
          align="center"
        />
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-xl bg-[var(--dark)] px-6 py-4 text-center text-white">
            <p className="text-sm font-semibold">LoopC BCS — Business Controlling System</p>
            <p className="text-xs text-slate-400">Dashboard · Users & roles · Branches · Audit history</p>
          </div>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bcsModules.map((module) => (
              <li key={module.slug}>
                <Link
                  href={bcsModuleHref(module.slug)}
                  className="flex h-full items-start gap-3 rounded-xl border border-[var(--border)] p-4 transition-colors hover:border-[#087bff]/40 hover:bg-[var(--background)]"
                >
                  <Icon name={module.icon} className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary-dark)]" />
                  <span>
                    <span className="block text-sm font-semibold text-[var(--text)]">{module.name}</span>
                    <span className="mt-0.5 block text-xs text-[var(--muted)]">{module.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4–10 — Module deep dives */}
      {bcsModules.map((module, index) => {
        const dark = index % 2 === 1;
        return (
          <Section key={module.slug} tone={dark ? "light" : "white"} labelledBy={`module-${module.slug}`}>
            <div className={`grid items-center gap-12 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <SectionIntro
                  id={`module-${module.slug}`}
                  eyebrow={module.shortName}
                  title={module.tagline}
                  description={module.description}
                />
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  {module.capabilities.map((group) => (
                    <div key={group.title}>
                      <h3 className="text-sm font-semibold text-[var(--text)]">{group.title}</h3>
                      <ul className="mt-2 space-y-1.5 text-sm text-[var(--muted)]">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link
                  href={bcsModuleHref(module.slug)}
                  className="mt-8 inline-flex text-sm font-semibold text-[var(--primary-dark)] hover:underline"
                >
                  More about {module.name} →
                </Link>
              </div>
              <div className="rounded-2xl bg-[var(--dark)] p-3 sm:p-4">
                <BcsPreview active={module.slug} compact />
              </div>
            </div>
          </Section>
        );
      })}

      {/* 11 — Security and permissions */}
      <Section tone="dark" labelledBy="security-title">
        <SectionIntro
          id="security-title"
          light
          eyebrow="Security & permissions"
          title="Control who sees and changes what."
          description="Business data is sensitive. BCS access is controlled by role and checked on the server, not just hidden in the interface."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {securityPoints.map((point) => (
            <li key={point.title} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <Icon name={point.icon} className="h-5 w-5 text-[#5cc8ff]" />
              <h3 className="mt-3 font-semibold text-white">{point.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{point.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 12 — Supported industries */}
      <Section tone="white" labelledBy="bcs-industries-title">
        <SectionIntro
          id="bcs-industries-title"
          eyebrow="Supported industries"
          title="Built for businesses that buy, stock and sell."
        />
        <ul className="mt-8 flex flex-wrap gap-2">
          {bcsIndustries.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className={`inline-flex min-h-10 items-center rounded-lg border px-4 text-sm font-medium transition-colors ${
                  industry.slug === "jewellery"
                    ? "border-[#087bff]/40 bg-blue-50 text-[var(--primary-dark)]"
                    : "border-[var(--border)] text-[var(--text)] hover:border-[#087bff]/40"
                }`}
              >
                {industry.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 13 — Integrations */}
      <Section tone="light" labelledBy="integrations-title">
        <SectionIntro id="integrations-title" eyebrow="Integrations" title="Connect BCS to the rest of your business." />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {integrationPoints.map((point) => (
            <li key={point.title} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <h3 className="font-semibold text-[var(--text)]">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{point.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 14 — Editions and pricing */}
      <Section tone="white" labelledBy="editions-title" id="editions">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro
            id="editions-title"
            eyebrow="Editions & pricing"
            title="Start with what you need. Add more as you grow."
            description="Prices are in INR and exclude applicable taxes. Enterprise editions cover custom modules, limits and support."
          />
          <ButtonLink href="/pricing" variant="secondary" arrow>
            Compare editions
          </ButtonLink>
        </div>
        {plans.length > 0 ? (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => {
              const custom = plan.isCustomPricing || plan.monthlyPriceInr == null;
              const features = plan.features.filter((feature) => feature.enabled);
              return (
                <li
                  key={plan.slug}
                  className={`flex flex-col rounded-xl border p-5 ${
                    plan.isPopular ? "border-[#087bff] ring-1 ring-[#087bff]" : "border-[var(--border)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-[var(--text)]">{plan.name}</h3>
                    {plan.isPopular ? (
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--primary-dark)]">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-2xl font-bold text-[var(--text)]">
                    {custom ? "Custom" : formatInrFromPaise(plan.monthlyPriceInr)}
                    {!custom ? <span className="text-sm font-medium text-[var(--muted)]"> /month</span> : null}
                  </p>
                  {plan.description ? <p className="mt-2 text-sm text-[var(--muted)]">{plan.description}</p> : null}
                  <ul className="mt-4 flex-1 space-y-1.5 text-sm text-slate-700">
                    {features.map((feature) => (
                      <li key={feature.id} className="flex gap-2">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary-dark)]" />
                        {feature.label || featureLabels[feature.moduleKey] || feature.moduleKey}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={custom ? bcsProduct.demoHref : `${portal}/signup?plan=${encodeURIComponent(plan.slug)}&cycle=MONTHLY`}
                    variant={plan.isPopular ? "primary" : "secondary"}
                    size="sm"
                    className="mt-5"
                  >
                    {custom ? "Contact sales" : "Choose plan"}
                  </ButtonLink>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--background)] p-6 text-[var(--muted)]">
            Edition details are being updated. <Link href={bcsProduct.demoHref} className="font-semibold text-[var(--primary-dark)] hover:underline">Contact us</Link> for current pricing.
          </p>
        )}
      </Section>

      {/* 15 — Demo request */}
      <section className="on-dark bg-[var(--dark)] py-16 text-white" aria-labelledby="bcs-demo-title">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 id="bcs-demo-title" className="type-h2 text-white">
              See LoopC BCS with your own workflow.
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">
              We walk through the modules that matter to your business and recommend an edition.
            </p>
          </div>
          <ButtonLink href={bcsProduct.demoHref} size="lg" arrow>
            Book a BCS Demo
          </ButtonLink>
        </div>
      </section>

      {/* 16 — FAQs */}
      <Section tone="white" labelledBy="bcs-faq-title">
        <SectionIntro id="bcs-faq-title" eyebrow="FAQ" title="Questions about LoopC BCS" />
        <div className="mt-8 max-w-3xl">
          <FaqList items={faqs} />
        </div>
      </Section>
    </>
  );
}
