import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BcsPreview } from "@/components/bcs/bcs-preview";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IllustrationNote, Section, SectionIntro } from "@/components/ui/section";
import { bcsModuleHref, getBcsModule } from "@/lib/bcs";
import {
  getIndustry,
  getIndustryBcsModules,
  getIndustryFit,
  getIndustryProblems,
  industries,
} from "@/lib/industries";
import { getBreadcrumbSchema, getFaqPageSchema, getIndustryDescription, pageMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

type Params = { slug: string };

const fitLabel = {
  bcs: "Ready-made in LoopC BCS",
  both: "LoopC BCS + custom development",
  custom: "Custom development",
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  const fit = getIndustryFit(industry);
  return pageMetadata({
    title:
      industry.slug === "jewellery"
        ? "Jewellery ERP & Business Management Software | LoopC BCS"
        : `${industry.title} Software | ${fit === "custom" ? "Custom Development" : "LoopC BCS & Custom Software"} | LoopC`,
    description: getIndustryDescription(industry),
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const fit = getIndustryFit(industry);
  const problems = getIndustryProblems(industry);
  const modules = getIndustryBcsModules(industry)
    .map((item) => getBcsModule(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const related = industry.relevantServices
    .map((item) => getService(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const demoHref =
    industry.slug === "jewellery" ? "/contact?intent=demo&service=bcs-jewellery" : "/contact?intent=demo&service=bcs";

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.title, path: `/industries/${industry.slug}` },
        ])}
      />
      <JsonLd data={getFaqPageSchema(industry.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />

      <section className="on-dark relative overflow-hidden bg-[var(--dark)] text-white" aria-labelledby="industry-title">
        <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div
          className={`relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:py-20 ${
            fit !== "custom" ? "lg:grid-cols-[1fr_1fr]" : ""
          }`}
        >
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
              <Link href="/industries" className="hover:text-white">
                Industries
              </Link>{" "}
              / <span className="text-slate-200">{industry.title}</span>
            </nav>
            <p className="mt-6 inline-flex rounded-md border border-white/15 px-2 py-1 text-xs font-semibold text-[#5cc8ff]">
              {fitLabel[fit]}
            </p>
            <h1 id="industry-title" className="type-h1 mt-4 text-white">
              {industry.slug === "jewellery" ? "Jewellery business management software" : `Software for ${industry.title.toLowerCase()}`}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{industry.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {fit === "custom" ? (
                <ButtonLink href="/contact?intent=project&service=custom-software" size="lg" arrow>
                  Discuss your project
                </ButtonLink>
              ) : (
                <ButtonLink href={demoHref} size="lg" arrow>
                  Book a demo
                </ButtonLink>
              )}
              <ButtonLink href={fit === "custom" ? "/services" : "/products/bcs"} size="lg" variant="outline-dark">
                {fit === "custom" ? "Our services" : "Explore LoopC BCS"}
              </ButtonLink>
            </div>
          </div>
          {fit !== "custom" ? (
            <div>
              <BcsPreview active={industry.slug === "jewellery" ? "jewellery" : "overview"} />
              <IllustrationNote light />
            </div>
          ) : null}
        </div>
      </section>

      <Section tone="white" labelledBy="challenge-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionIntro id="challenge-title" eyebrow="The challenge" title={industry.problem} />
            <ul className="mt-8 space-y-3">
              {problems.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-8">
            <h2 className="type-h3 text-[var(--text)]">How LoopC helps</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">{industry.solution}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {industry.capabilities.map((item) => (
                <li key={item} className="flex gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary-dark)]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-medium text-[var(--text)]">{industry.outcome}</p>
          </div>
        </div>
      </Section>

      {modules.length > 0 ? (
        <Section tone="light" labelledBy="industry-modules-title">
          <SectionIntro
            id="industry-modules-title"
            eyebrow={fit === "custom" ? "Connected BCS modules" : "LoopC BCS modules"}
            title={fit === "custom" ? "Where BCS can support a custom system" : "Modules that fit this industry"}
            description={
              fit === "custom"
                ? "The core of this work is custom development. These BCS modules can handle accounting, stock or reporting alongside it."
                : "Ready-made capabilities in LoopC BCS. Custom development is available where your workflow needs more."
            }
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <li key={module.slug}>
                <Link
                  href={bcsModuleHref(module.slug)}
                  className="flex h-full gap-3 rounded-xl border border-[var(--border)] bg-white p-5 transition-colors hover:border-[#087bff]/40"
                >
                  <Icon name={module.icon} className="h-5 w-5 shrink-0 text-[var(--primary-dark)]" />
                  <span>
                    <span className="block font-semibold text-[var(--text)]">{module.name}</span>
                    <span className="mt-1 block text-sm text-[var(--muted)]">{module.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone="white" labelledBy="workflows-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionIntro id="workflows-title" eyebrow="Workflows" title="Typical flows we support" />
            <ul className="mt-8 space-y-3">
              {industry.workflows.map((item) => (
                <li key={item} className="rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionIntro eyebrow="Services" title="Custom development options" />
            <ul className="mt-8 flex flex-wrap gap-2">
              {related.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border)] px-4 text-sm font-medium text-[var(--text)] hover:border-[#087bff]/40"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="light" labelledBy="industry-faq-title">
        <SectionIntro id="industry-faq-title" eyebrow="FAQ" title="Questions we hear" />
        <div className="mt-8 max-w-3xl">
          <FaqList items={industry.faqs} />
        </div>
      </Section>

      <section className="on-dark bg-[var(--dark)] py-16 text-white" aria-labelledby="industry-cta-title">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <h2 id="industry-cta-title" className="type-h2 max-w-xl text-white">
            Discuss software for your {industry.title.toLowerCase()} business.
          </h2>
          <ButtonLink href={fit === "custom" ? "/contact?intent=project" : demoHref} size="lg" arrow>
            {fit === "custom" ? "Discuss your project" : "Book a demo"}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
