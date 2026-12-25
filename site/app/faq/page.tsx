import type { Metadata } from "next";
import { FaqSearch } from "@/components/faq-search";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { toBcsBrand } from "@/lib/bcs";
import { type ErpFaqItem, erpFetch } from "@/lib/erp-api";
import { type FaqCategory, faqCategories } from "@/lib/faqs";
import { getBreadcrumbSchema, getFaqPageSchema, pageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: pageSeo.faq.title,
  description: pageSeo.faq.description,
  path: "/faq",
});

type FaqPayload = { faqs: ErpFaqItem[] };

export default async function FaqPage() {
  const data = await erpFetch<FaqPayload>("/api/public/faqs?pageSlug=faq");
  const known = new Set(faqCategories.flatMap((category) => category.items.map((item) => item.q)));
  const cmsItems = (data?.faqs ?? [])
    .map((faq) => ({ q: toBcsBrand(faq.question), a: toBcsBrand(faq.answer) }))
    .filter((item) => !known.has(item.q));

  const categories: FaqCategory[] = cmsItems.length
    ? [...faqCategories, { id: "accounts", title: "Plans, billing and accounts", items: cmsItems }]
    : faqCategories;

  const allItems = categories.flatMap((category) => category.items);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <JsonLd data={getFaqPageSchema(allItems.map((item) => ({ question: item.q, answer: item.a })))} />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Answers about LoopC BCS, custom software projects, plans and support."
        dark
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <FaqSearch categories={categories} />
          <div className="mt-16 rounded-xl border border-[var(--border)] bg-[var(--background)] p-6">
            <h2 className="text-lg font-semibold text-[var(--text)]">Still have a question?</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">Send it to our team and we will reply by email.</p>
            <div className="mt-4">
              <ButtonLink href="/contact" size="sm" arrow>
                Contact us
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
