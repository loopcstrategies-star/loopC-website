import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionIntro } from "@/components/ui/section";
import { getServicesWithCms } from "@/lib/cms-services";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";
import { serviceGroups } from "@/lib/services";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: "/services",
});

export default async function ServicesPage() {
  const all = await getServicesWithCms();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="Services"
        title="Software built around your business."
        description="Custom software, websites, web applications, Android and iOS apps, SaaS platforms, design, integrations and long-term support."
        dark
      />

      {serviceGroups.map((group, index) => {
        const items = all.filter((service) => service.group === group.id);
        if (items.length === 0) return null;
        return (
          <Section key={group.id} tone={index % 2 === 0 ? "white" : "light"} labelledBy={`group-${group.id}`}>
            <SectionIntro id={`group-${group.id}`} title={group.label} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-6 transition-colors hover:border-[#087bff]/40"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary-dark)]">
                      <Icon name={service.motif} />
                    </span>
                    <h3 className="mt-4 font-semibold text-[var(--text)]">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{service.summary}</p>
                    <span className="mt-4 text-sm font-semibold text-[var(--primary-dark)]">
                      View service <span aria-hidden>→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}

      <Section tone="dark" labelledBy="services-bcs-title">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="services-bcs-title" className="type-h2 text-white">
              Looking for ready-made business software?
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">
              LoopC BCS covers ERP, accounting, sales and purchase, inventory, jewellery and analytics. Our services team can extend it for your workflow.
            </p>
          </div>
          <ButtonLink href="/products/bcs" size="lg" arrow>
            Explore LoopC BCS
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
