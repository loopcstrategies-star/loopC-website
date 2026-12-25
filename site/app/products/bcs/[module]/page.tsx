import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BcsPreview } from "@/components/bcs/bcs-preview";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IllustrationNote, Section, SectionIntro } from "@/components/ui/section";
import { bcsModuleHref, bcsProduct, getBcsModule, bcsModules } from "@/lib/bcs";
import { industries } from "@/lib/industries";
import { getBreadcrumbSchema, getSoftwareApplicationSchema, pageMetadata } from "@/lib/seo";

type Params = { module: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return bcsModules.map((item) => ({ module: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { module: slug } = await params;
  const mod = getBcsModule(slug);
  if (!mod) return {};
  return pageMetadata({
    title: mod.seoTitle,
    description: mod.seoDescription,
    path: bcsModuleHref(mod.slug),
  });
}

export default async function BcsModulePage({ params }: { params: Promise<Params> }) {
  const { module: slug } = await params;
  const mod = getBcsModule(slug);
  if (!mod) notFound();

  const related = mod.related
    .map((relatedSlug) => getBcsModule(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const fittingIndustries = industries.filter((industry) => industry.bcsModules?.includes(mod.slug));
  const demoHref = mod.slug === "jewellery" ? "/contact?intent=demo&service=bcs-jewellery" : bcsProduct.demoHref;

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "LoopC BCS", path: "/products/bcs" },
          { name: mod.name, path: bcsModuleHref(mod.slug) },
        ])}
      />
      <JsonLd
        data={getSoftwareApplicationSchema({
          name: `LoopC BCS — ${mod.name}`,
          description: mod.seoDescription,
          path: bcsModuleHref(mod.slug),
        })}
      />

      <section className="on-dark relative overflow-hidden bg-[var(--dark)] text-white" aria-labelledby="module-title">
        <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
              <Link href="/products" className="hover:text-white">
                Products
              </Link>{" "}
              /{" "}
              <Link href="/products/bcs" className="hover:text-white">
                LoopC BCS
              </Link>{" "}
              / <span className="text-slate-200">{mod.shortName}</span>
            </nav>
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5cc8ff]">
              <Icon name={mod.icon} className="h-4 w-4" /> LoopC BCS module
            </p>
            <h1 id="module-title" className="type-h1 mt-4 text-white">
              {mod.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-slate-200">{mod.tagline}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-300">{mod.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={demoHref} size="lg" arrow>
                Book a demo
              </ButtonLink>
              <ButtonLink href="/products/bcs" size="lg" variant="outline-dark">
                All BCS modules
              </ButtonLink>
            </div>
          </div>
          <div>
            <BcsPreview active={mod.slug} />
            <IllustrationNote light />
          </div>
        </div>
      </section>

      <Section tone="white" labelledBy="capabilities-title">
        <SectionIntro id="capabilities-title" eyebrow="Capabilities" title={`What ${mod.name} covers`} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {mod.capabilities.map((group) => (
            <div key={group.title} className="rounded-xl border border-[var(--border)] p-6">
              <h3 className="font-semibold text-[var(--text)]">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary-dark)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-[var(--muted)]">
          Availability of specific features can vary by edition and deployment. We confirm the exact scope during your demo.
        </p>
      </Section>

      <Section tone="light" labelledBy="outcomes-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionIntro id="outcomes-title" eyebrow="Why it matters" title="What changes for your team" />
            <ul className="mt-8 space-y-4">
              {mod.outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-[var(--text)]">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary-dark)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-h3 text-[var(--text)]">Ideal for</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {mod.idealFor.map((item) => (
                <li key={item} className="rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
            {fittingIndustries.length > 0 ? (
              <>
                <h2 className="type-h3 mt-10 text-[var(--text)]">Industry solutions</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {fittingIndustries.map((industry) => (
                    <li key={industry.slug}>
                      <Link
                        href={`/industries/${industry.slug}`}
                        className="inline-flex rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm font-medium text-[var(--primary-dark)] hover:border-[#087bff]/40"
                      >
                        {industry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="related-title">
        <SectionIntro
          id="related-title"
          eyebrow="Connected modules"
          title="Works together with"
          description="BCS modules share the same data, so information entered once is available everywhere it is needed."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={bcsModuleHref(item.slug)}
                className="flex h-full gap-4 rounded-xl border border-[var(--border)] p-5 transition-colors hover:border-[#087bff]/40"
              >
                <Icon name={item.icon} className="h-5 w-5 shrink-0 text-[var(--primary-dark)]" />
                <span>
                  <span className="block font-semibold text-[var(--text)]">{item.name}</span>
                  <span className="mt-1 block text-sm text-[var(--muted)]">{item.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="on-dark bg-[var(--dark)] py-16 text-white" aria-labelledby="module-cta-title">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 id="module-cta-title" className="type-h2 text-white">
              See {mod.name} in a demo.
            </h2>
            <p className="mt-3 max-w-xl text-slate-300">Tell us how your business works and we&apos;ll show you the relevant screens.</p>
          </div>
          <ButtonLink href={demoHref} size="lg" arrow>
            Book a demo
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
