import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Section, SectionIntro } from "@/components/ui/section";
import { type ErpWebsitePage, erpFetch, sectionByKey } from "@/lib/erp-api";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.solutions.title,
  description: pageSeo.solutions.description,
  path: "/solutions",
});

type PagePayload = { page: ErpWebsitePage };

function SolutionCard({ solution }: { solution: (typeof solutions)[number] }) {
  return (
    <Link
      href={solution.href}
      className="group flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-6 transition-colors hover:border-[#087bff]/40"
    >
      <h3 className="text-lg font-semibold text-[var(--text)]">{solution.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{solution.summary}</p>
      <ul className="mt-4 flex-1 space-y-1.5 text-sm text-slate-700">
        {solution.points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden />
            {point}
          </li>
        ))}
      </ul>
      <span className="mt-5 text-sm font-semibold text-[var(--primary-dark)]">
        Learn more <span aria-hidden>→</span>
      </span>
    </Link>
  );
}

export default async function SolutionsPage() {
  const data = await erpFetch<PagePayload>("/api/public/pages/solutions");
  const hero = sectionByKey(data?.page?.sections, "hero");
  const products = solutions.filter((solution) => solution.kind === "product");
  const servicesList = solutions.filter((solution) => solution.kind === "service");

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />
      <PageHero
        eyebrow="Solutions"
        title={hero?.title || "Ready-made software, custom development, or both."}
        description={
          hero?.subtitle ||
          hero?.body ||
          "Start with LoopC BCS when your needs match a business platform. Choose custom development when your workflow needs something built around it."
        }
        dark
      />
      <Section tone="white" labelledBy="ready-made-title">
        <SectionIntro
          id="ready-made-title"
          eyebrow="Ready-made"
          title="LoopC BCS solutions"
          description="Business software you can start using with configuration, not a long build."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {products.map((solution) => (
            <li key={solution.slug}>
              <SolutionCard solution={solution} />
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="light" labelledBy="custom-solutions-title">
        <SectionIntro
          id="custom-solutions-title"
          eyebrow="Built for you"
          title="Custom development and integration"
          description="Software designed around how your business works."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {servicesList.map((solution) => (
            <li key={solution.slug}>
              <SolutionCard solution={solution} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
