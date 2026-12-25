import Link from "next/link";
import { BcsPreview } from "@/components/bcs/bcs-preview";
import { PhonePreview } from "@/components/bcs/phone-preview";
import { FadeIn } from "@/components/motion/fade-in";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IllustrationNote, Section, SectionIntro } from "@/components/ui/section";
import { bcsModuleHref, bcsModules, bcsProduct } from "@/lib/bcs";
import { industries } from "@/lib/industries";
import {
  getBuildSoftwareCta,
  getDemoCta,
  getExploreBcsCta,
  getProjectCta,
} from "@/lib/navigation";
import { fourStageProcess } from "@/lib/process";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { companyCapabilities, siteConfig, whyLoopc } from "@/lib/site-config";

/* 2 — Hero */
export function HomeHero({
  title = siteConfig.positioning.heroHeadline,
  subtitle = siteConfig.supportingLine,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}) {
  const primary = getExploreBcsCta();
  const secondary = getBuildSoftwareCta();
  return (
    <section className="on-dark relative overflow-hidden bg-[var(--dark)] text-white" aria-labelledby="home-hero-title">
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#087bff]/20 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5cc8ff]">
            {siteConfig.positioning.eyebrow}
          </p>
          <h1 id="home-hero-title" className="type-display mt-5 text-white">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={ctaHref || primary.href} size="lg" arrow>
              {ctaLabel || primary.label}
            </ButtonLink>
            <ButtonLink href={secondaryCtaHref || secondary.href} size="lg" variant="outline-dark">
              {secondaryCtaLabel || secondary.label}
            </ButtonLink>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
            <div>
              <dt className="text-slate-400">Product</dt>
              <dd className="mt-1 font-semibold text-white">LoopC BCS</dd>
            </div>
            <div>
              <dt className="text-slate-400">Modules</dt>
              <dd className="mt-1 font-semibold text-white">{bcsModules.length} connected</dd>
            </div>
            <div>
              <dt className="text-slate-400">Services</dt>
              <dd className="mt-1 font-semibold text-white">Web · Mobile · SaaS</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <BcsPreview />
          <div className="absolute -bottom-8 -left-6 hidden w-36 sm:block lg:-left-10">
            <PhonePreview />
          </div>
          <IllustrationNote light>
            Illustrative LoopC BCS and mobile previews with sample data.
          </IllustrationNote>
        </div>
      </div>
    </section>
  );
}

/* 3 — Company capabilities */
export function CapabilitiesSection() {
  return (
    <Section tone="white" labelledBy="capabilities-title">
      <SectionIntro
        id="capabilities-title"
        eyebrow="What LoopC does"
        title="Business software and digital products, from one team."
        description="Ready-made business software when it fits, custom development when it doesn't — and the web and mobile expertise to connect both."
      />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
        {companyCapabilities.map((item) => (
          <li key={item.title} className="bg-white">
            <Link href={item.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-[var(--background)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary-dark)]">
                <Icon name={item.icon} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
              <span className="mt-4 text-sm font-semibold text-[var(--primary-dark)]">
                Learn more <span aria-hidden className="inline-block transition-transform motion-safe:group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* 4 — BCS showcase */
export function BcsShowcaseSection({ title, description }: { title?: string; description?: string }) {
  return (
    <Section tone="dark" labelledBy="bcs-showcase-title" className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionIntro
            id="bcs-showcase-title"
            light
            eyebrow={bcsProduct.fullName}
            title={title || siteConfig.positioning.bcsHeadline}
            description={description || bcsProduct.summary}
          />
          <ul className="mt-8 space-y-3 text-sm text-slate-300">
            {[
              "Dashboard with revenue, expenses, receivables and payables",
              "ERP, accounting, sales & purchase, inventory and jewellery modules",
              "Business reporting and period comparisons from the same data",
              "Users, roles and permissions for every branch",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#5cc8ff]" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={bcsProduct.demoHref} arrow>
              Book a BCS Demo
            </ButtonLink>
            <ButtonLink href={bcsProduct.href} variant="outline-dark">
              Explore LoopC BCS
            </ButtonLink>
          </div>
        </div>
        <FadeIn>
          <BcsPreview active="analytics" />
          <IllustrationNote light />
        </FadeIn>
      </div>
    </Section>
  );
}

/* 5 — BCS modules */
export function BcsModulesSection() {
  return (
    <Section tone="light" labelledBy="bcs-modules-title" id="modules">
      <SectionIntro
        id="bcs-modules-title"
        eyebrow="BCS modules"
        title="Every module, one connected system."
        description="ERP is part of LoopC BCS — not a separate product. Choose the modules your business needs; they share the same customers, items and accounts."
      />
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {bcsModules.map((module) => (
          <li key={module.slug}>
            <Link
              href={bcsModuleHref(module.slug)}
              className="group flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)] transition-[border-color,box-shadow] hover:border-[#087bff]/40 hover:shadow-[var(--shadow-md)]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--dark)] text-[#5cc8ff]">
                  <Icon name={module.icon} />
                </span>
                <h3 className="text-lg font-semibold text-[var(--text)]">{module.name}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{module.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {module.capabilities
                  .flatMap((group) => group.items)
                  .slice(0, 4)
                  .map((item) => (
                    <li key={item} className="rounded-md bg-[var(--background)] px-2 py-1 text-xs text-slate-600">
                      {item}
                    </li>
                  ))}
              </ul>
              <span className="mt-auto pt-5 text-sm font-semibold text-[var(--primary-dark)]">
                Learn more <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* 6 — Custom software development */
export function CustomDevelopmentSection() {
  const featured = [
    "web-development",
    "web-application-development",
    "android-development",
    "ios-development",
    "saas-development",
    "custom-software-development",
  ]
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <Section tone="white" labelledBy="custom-dev-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionIntro
          id="custom-dev-title"
          eyebrow="Custom software development"
          title="When your business needs something built."
          description="Websites, web applications, Android and iOS apps, SaaS platforms and custom business software — designed around your workflow."
        />
        <ButtonLink href={getProjectCta().href} variant="secondary" arrow>
          {getProjectCta().label}
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((service) => (
          <li key={service.slug}>
            <Link
              href={service.href}
              className="group flex h-full flex-col rounded-xl border border-[var(--border)] p-6 transition-colors hover:border-[#087bff]/40 hover:bg-[var(--background)]"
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
}

/* 7 — Industries */
export function IndustriesSection() {
  const jewellery = industries.find((industry) => industry.slug === "jewellery");
  const others = industries.filter((industry) => industry.slug !== "jewellery");
  return (
    <Section tone="light" labelledBy="industries-title">
      <SectionIntro
        id="industries-title"
        eyebrow="Industries"
        title="Solutions shaped by how each industry works."
        description="Ready-made BCS capabilities where they fit, and custom development where your industry needs something specific."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        {jewellery ? (
          <Link
            href="/industries/jewellery"
            className="on-dark group relative flex flex-col justify-between overflow-hidden rounded-xl bg-[var(--dark)] p-8 text-white"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#00b9f1]/15 blur-3xl" aria-hidden />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-md border border-white/15 px-2 py-1 text-xs font-semibold text-[#5cc8ff]">
                <Icon name="jewellery" className="h-4 w-4" /> Ready-made in LoopC BCS
              </span>
              <h3 className="type-h3 mt-5 text-white">Jewellery business management</h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">{jewellery.summary}</p>
              <ul className="mt-6 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                {jewellery.capabilities.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#5cc8ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <span className="relative mt-8 text-sm font-semibold text-[#5cc8ff]">
              See the jewellery solution <span aria-hidden>→</span>
            </span>
          </Link>
        ) : null}
        <ul className="grid gap-3 sm:grid-cols-2">
          {others.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-4 transition-colors hover:border-[#087bff]/40"
              >
                <span className="font-semibold text-[var(--text)]">{industry.title}</span>
                <span className="mt-1 text-xs text-[var(--muted)]">
                  {industry.fit === "custom" ? "Custom development" : industry.fit === "bcs" ? "LoopC BCS" : "BCS + custom"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* 9 — Why LoopC */
export function WhyLoopcSection() {
  return (
    <Section tone="white" labelledBy="why-title">
      <SectionIntro
        id="why-title"
        eyebrow="Why LoopC"
        title="A partner that understands both software and business."
      />
      <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {whyLoopc.map((item) => (
          <li key={item.title} className="flex gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary-dark)]">
              <Icon name={item.icon} />
            </span>
            <div>
              <h3 className="font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* 10 — Development process */
export function ProcessSection() {
  return (
    <Section tone="light" labelledBy="process-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionIntro id="process-title" eyebrow="How we work" title="Four stages from idea to running software." />
        <ButtonLink href="/process" variant="secondary">
          Our process
        </ButtonLink>
      </div>
      <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {fourStageProcess.map((step) => (
          <li key={step.id} className="relative rounded-xl border border-[var(--border)] bg-white p-6">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[var(--primary-dark)]">
              {step.num}
            </span>
            <h3 className="mt-3 text-lg font-semibold text-[var(--text)]">{step.title}</h3>
            <p className="mt-2 text-sm font-medium text-slate-700">{step.summary}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{step.detail}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* 11 — Case studies */
export function CaseStudiesSection() {
  if (projects.length === 0) return null;
  return (
    <Section tone="white" labelledBy="case-studies-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionIntro
          id="case-studies-title"
          eyebrow="Case studies"
          title="Products we have built and run."
          description="Real projects only — no invented clients or metrics."
        />
        <ButtonLink href="/work" variant="secondary">
          All case studies
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-5">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={project.href}
              className="group grid gap-6 rounded-xl border border-[var(--border)] p-6 transition-colors hover:border-[#087bff]/40 md:grid-cols-[1fr_1.4fr] md:p-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--primary-dark)]">{project.sector}</p>
                <h3 className="type-h3 mt-2 text-[var(--text)]">{project.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technology.map((tech) => (
                    <li key={tech} className="rounded-md bg-[var(--background)] px-2 py-1 text-xs text-slate-600">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                <p>
                  <span className="font-semibold text-[var(--text)]">Challenge. </span>
                  {project.challenge}
                </p>
                <p>
                  <span className="font-semibold text-[var(--text)]">Delivered. </span>
                  {project.product}
                </p>
                <span className="inline-block pt-1 font-semibold text-[var(--primary-dark)]">
                  Read the case study <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* 12 — Final CTA */
export function FinalCtaSection({ title, description }: { title?: string; description?: string }) {
  const project = getProjectCta();
  const demo = getDemoCta();
  return (
    <section className="on-dark relative overflow-hidden bg-[var(--dark)] py-20 text-white sm:py-24" aria-labelledby="final-cta-title">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#087bff]/50 to-transparent" aria-hidden />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="final-cta-title" className="type-h1 text-white">
          {title || siteConfig.positioning.finalCtaHeadline}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {description || siteConfig.positioning.finalCtaCopy}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={project.href} size="lg" arrow>
            {project.label}
          </ButtonLink>
          <ButtonLink href={demo.href} size="lg" variant="outline-dark">
            {demo.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
