"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { BcsPreview } from "@/components/bcs/bcs-preview";
import { PhonePreview } from "@/components/bcs/phone-preview";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IllustrationNote, SectionIntro } from "@/components/ui/section";
import { bcsModuleHref, bcsModules, bcsProduct } from "@/lib/bcs";

const tabs = [
  { id: "overview", label: "Dashboard", icon: "analytics" },
  ...bcsModules.map((module) => ({ id: module.slug, label: module.shortName, icon: module.icon as string })),
];

export function ProductDemoSection() {
  const [active, setActive] = useState("overview");
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeModule = bcsModules.find((module) => module.slug === active);

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="on-dark bg-[var(--dark-surface)] py-20 text-white sm:py-24" aria-labelledby="product-demo-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro
          id="product-demo-title"
          light
          eyebrow="Product tour"
          title="Explore LoopC BCS, module by module."
          description="Switch between modules to see how BCS organises each part of the business."
        />
        <div
          role="tablist"
          aria-label="BCS modules"
          className="mt-10 flex gap-1 overflow-x-auto rounded-lg border border-white/10 bg-white/[0.03] p-1"
        >
          {tabs.map((tab, index) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md px-3.5 text-sm font-medium transition-colors ${
                  selected ? "bg-[#087bff] text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon name={tab.icon} className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="mt-8 grid items-start gap-10 lg:grid-cols-[1.35fr_0.65fr]"
        >
          <div>
            <div className="flex items-end gap-4">
              <BcsPreview active={active} className="flex-1" />
              <PhonePreview className="hidden w-32 shrink-0 md:block" />
            </div>
            <IllustrationNote light />
          </div>
          <div>
            <h3 className="type-h3 text-white">{activeModule ? activeModule.name : "Business dashboard"}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {activeModule
                ? activeModule.description
                : "Revenue, expenses, sales, outstanding receivables and payables — the numbers owners check every day, on one screen."}
            </p>
            {activeModule ? (
              <ul className="mt-5 space-y-2 text-sm text-slate-200">
                {activeModule.capabilities.flatMap((group) => group.items).slice(0, 6).map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#5cc8ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={bcsProduct.demoHref} size="sm">
                Request a demo
              </ButtonLink>
              <Link
                href={activeModule ? bcsModuleHref(activeModule.slug) : bcsProduct.href}
                className="inline-flex min-h-9 items-center text-sm font-semibold text-[#5cc8ff] hover:underline"
              >
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
