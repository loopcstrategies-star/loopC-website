import type { Metadata } from "next";
import Link from "next/link";
import { BcsPreview } from "@/components/bcs/bcs-preview";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IllustrationNote, Section, SectionIntro } from "@/components/ui/section";
import { bcsModuleHref, bcsModules, bcsProduct } from "@/lib/bcs";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.products.title,
  description: pageSeo.products.description,
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <PageHero
        eyebrow="Products"
        title="Business software that gives you control."
        description="LoopC BCS is our business software platform. Its modules cover operations, finance, trade, stock, jewellery and reporting — in one connected system."
        dark
      />

      <Section tone="white" labelledBy="bcs-product-title">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionIntro
              id="bcs-product-title"
              eyebrow="Flagship product"
              title={bcsProduct.fullName}
              description={bcsProduct.description}
            />
            <p className="mt-4 font-medium text-[var(--text)]">{bcsProduct.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={bcsProduct.href} arrow>
                Explore LoopC BCS
              </ButtonLink>
              <ButtonLink href={bcsProduct.demoHref} variant="secondary">
                Book a demo
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-2xl bg-[var(--dark)] p-3 sm:p-5">
            <BcsPreview />
            <IllustrationNote light />
          </div>
        </div>
      </Section>

      <Section tone="light" labelledBy="modules-title">
        <SectionIntro
          id="modules-title"
          eyebrow="BCS modules"
          title="Six modules. One system."
          description="Every module is part of LoopC BCS. Availability depends on your edition and deployment."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bcsModules.map((module) => (
            <li key={module.slug}>
              <Link
                href={bcsModuleHref(module.slug)}
                className="flex h-full gap-4 rounded-xl border border-[var(--border)] bg-white p-5 transition-colors hover:border-[#087bff]/40"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--dark)] text-[#5cc8ff]">
                  <Icon name={module.icon} />
                </span>
                <span>
                  <span className="block font-semibold text-[var(--text)]">{module.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[var(--muted)]">{module.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" labelledBy="custom-title">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[var(--border)] p-8 md:flex-row md:items-center">
          <div>
            <h2 id="custom-title" className="type-h3 text-[var(--text)]">
              Need software that isn&apos;t a standard product?
            </h2>
            <p className="mt-2 max-w-xl text-[var(--muted)]">
              Custom software, websites and mobile apps are LoopC services, built around your workflow.
            </p>
          </div>
          <ButtonLink href="/services" variant="secondary" arrow>
            View services
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
