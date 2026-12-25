import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section, SectionIntro } from "@/components/ui/section";
import { getServiceWithCms } from "@/lib/cms-services";
import { fourStageProcess } from "@/lib/process";
import { getBreadcrumbSchema, getServiceSchema, pageMetadata } from "@/lib/seo";
import { getRelatedServices, services } from "@/lib/services";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceWithCms(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} | LoopC`,
    description: service.summary,
    path: service.href,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = await getServiceWithCms(slug);
  if (!service) notFound();
  const related = getRelatedServices(service.slug);
  const contactHref = `/contact?intent=project&service=${service.contactService}`;

  return (
    <>
      <JsonLd data={getServiceSchema(service)} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: service.href },
        ])}
      />
      <section className="on-dark relative overflow-hidden bg-[var(--dark)] text-white" aria-labelledby="service-title">
        <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
            <Link href="/services" className="hover:text-white">
              Services
            </Link>{" "}
            / <span className="text-slate-200">{service.shortTitle}</span>
          </nav>
          <span className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white/5 text-[#5cc8ff] ring-1 ring-white/10">
            <Icon name={service.motif} />
          </span>
          <h1 id="service-title" className="type-h1 mt-5 max-w-3xl text-white">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{service.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={contactHref} size="lg" arrow>
              Discuss your project
            </ButtonLink>
            <ButtonLink href="/work" size="lg" variant="outline-dark">
              See case studies
            </ButtonLink>
          </div>
        </div>
      </section>

      <Section tone="white" labelledBy="includes-title">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionIntro id="includes-title" eyebrow="Scope" title="What the work includes" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 rounded-lg border border-[var(--border)] p-4 text-sm text-slate-700">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary-dark)]" />
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="type-h3 mt-12 text-[var(--text)]">What you should expect</h2>
            <ul className="mt-4 space-y-3">
              {service.outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary-dark)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-xl border border-[var(--border)] bg-[var(--background)] p-6">
            <h2 className="font-semibold text-[var(--text)]">Who it is for</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{service.whoFor}</p>
            <ButtonLink href={contactHref} className="mt-6 w-full">
              Start a conversation
            </ButtonLink>
            {related.length ? (
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">Related services</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={item.href} className="font-medium text-[var(--primary-dark)] hover:underline">
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </Section>

      <Section tone="light" labelledBy="service-process-title">
        <SectionIntro id="service-process-title" eyebrow="How we deliver" title="Discover, design, develop, deploy." />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {fourStageProcess.map((step) => (
            <li key={step.id} className="rounded-xl border border-[var(--border)] bg-white p-5">
              <span className="text-sm font-bold text-[var(--primary-dark)]">{step.num}</span>
              <h3 className="mt-2 font-semibold text-[var(--text)]">{step.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{step.summary}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
