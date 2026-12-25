import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionIntro } from "@/components/ui/section";
import { getDemoCta, getProjectCta } from "@/lib/navigation";
import { deliveryProcess } from "@/lib/process";
import { getBreadcrumbSchema, pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.process.title,
  description: pageSeo.process.description,
  path: "/process",
});

const bcsOnboarding = [
  { title: "Demo and fit check", detail: "We walk through LoopC BCS with your workflow and confirm which modules and edition fit." },
  { title: "Setup and configuration", detail: "Company, branches, users, roles, tax settings and the modules you need." },
  { title: "Data import", detail: "Opening balances, items, customers and suppliers from your existing records." },
  { title: "Training and go-live", detail: "Role-based training for your team, then support as you start using it day to day." },
];

export default function ProcessPage() {
  const demo = getDemoCta();
  const project = getProjectCta();

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Process", path: "/process" },
        ])}
      />
      <PageHero
        eyebrow="How we work"
        title="A clear process from first conversation to long-term support."
        description="Whether you are adopting LoopC BCS or building custom software, you will know what happens next, who is involved and what you receive at each stage."
        dark
      />
      <Section tone="white" labelledBy="custom-process-title">
        <SectionIntro
          id="custom-process-title"
          eyebrow="Custom development"
          title="How we build custom software"
          description="Seven steps, run in short cycles with regular reviews so you can see progress and change direction early."
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {deliveryProcess.map((step) => (
            <li key={step.id} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <span className="font-mono text-sm font-semibold text-[var(--primary-dark)]">{step.num}</span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">{step.title}</h3>
              <p className="mt-1 text-sm font-medium text-slate-700">{step.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{step.detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ButtonLink href={project.href} arrow>
            {project.label}
          </ButtonLink>
        </div>
      </Section>
      <Section tone="light" labelledBy="bcs-onboarding-title">
        <SectionIntro
          id="bcs-onboarding-title"
          eyebrow="LoopC BCS"
          title="How BCS onboarding works"
          description="Ready-made software still needs the right setup. We help you configure it around your business."
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {bcsOnboarding.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <span className="font-mono text-sm font-semibold text-[var(--primary-dark)]">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{step.detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ButtonLink href={demo.href} arrow>
            {demo.label}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
