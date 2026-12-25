import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Icon } from "@/components/ui/icon";
import { Section, SectionIntro } from "@/components/ui/section";
import { type ErpWebsitePage, erpFetch, sectionByKey } from "@/lib/erp-api";
import { getIndustryFit, industries } from "@/lib/industries";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.industries.title,
  description: pageSeo.industries.description,
  path: "/industries",
});

type PagePayload = { page: ErpWebsitePage };

const fitLabel = {
  bcs: "Ready-made in LoopC BCS",
  both: "LoopC BCS + custom",
  custom: "Custom development",
} as const;

export default async function IndustriesPage() {
  const data = await erpFetch<PagePayload>("/api/public/pages/industries");
  const hero = sectionByKey(data?.page?.sections, "hero");
  const jewellery = industries.find((industry) => industry.slug === "jewellery");
  const others = industries.filter((industry) => industry.slug !== "jewellery");

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <PageHero
        eyebrow="Industries"
        title={hero?.title || "Software shaped by how your industry works."}
        description={
          hero?.subtitle ||
          hero?.body ||
          "Each industry page shows what is ready-made in LoopC BCS and where we build custom software instead."
        }
        dark
      />
      <Section tone="white" labelledBy="industries-list-title">
        <h2 id="industries-list-title" className="sr-only">
          Industries we serve
        </h2>
        {jewellery ? (
          <Link
            href="/industries/jewellery"
            className="on-dark flex flex-col justify-between gap-6 rounded-xl bg-[var(--dark)] p-8 text-white md:flex-row md:items-center"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#5cc8ff]">
                <Icon name="jewellery" className="h-4 w-4" /> {fitLabel.bcs}
              </p>
              <h3 className="type-h3 mt-3 text-white">Jewellery</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">{jewellery.summary}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-[#5cc8ff]">View jewellery solution →</span>
          </Link>
        ) : null}
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="flex h-full flex-col rounded-xl border border-[var(--border)] p-6 transition-colors hover:border-[#087bff]/40"
              >
                <span className="text-xs font-semibold text-[var(--primary-dark)]">{fitLabel[getIndustryFit(industry)]}</span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">{industry.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{industry.summary}</p>
                <span className="mt-4 text-sm font-semibold text-[var(--primary-dark)]">
                  View industry <span aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="light" labelledBy="industry-difference-title">
        <SectionIntro
          id="industry-difference-title"
          title="Ready-made or custom?"
          description="LoopC BCS covers businesses that buy, stock and sell — retail, wholesale, trading, distribution and jewellery. Where an industry's core workflow is different, such as healthcare, education or professional services, we build custom software and connect BCS where it helps."
        />
      </Section>
    </>
  );
}
